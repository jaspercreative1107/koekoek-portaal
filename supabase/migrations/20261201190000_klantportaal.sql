-- Klantportaal Koekoek Creative
--
-- Eén database voor alle klanten. Row Level Security dwingt in de database zelf af
-- dat iemand alleen de regels van zijn eigen klant ziet, en alleen wat live staat.
--
--   klanten       één rij per klant (naam, intro, logo, afspraak met uren en tarief)
--   beheerders    wie alles mag zien en wijzigen (Koekoek Creative)
--   leden         welke contactpersoon bij welke klant hoort
--   items         planning, opleveringen, actiepunten en logboek; `live` = zichtbaar voor de klant
--   wijzigingen   voorgestelde nieuwe versie van een item dat al live staat (alleen beheerder)
--   notities      interne notitie bij een item (alleen beheerder)
--   reacties      reacties van klant en beheerder, per item of algemeen
--   accounts      onthoudt of iemand nog een tijdelijk wachtwoord heeft
--
-- Inloggen gaat via Supabase Auth met e-mailadres en wachtwoord. Wie een tijdelijk
-- wachtwoord heeft gekregen, komt nergens bij tot hij zelf een wachtwoord heeft gekozen.
--
-- Bestanden staan in de afgeschermde bucket `portaal`, pad: <klant_id>/<item_id>/<bestand>
-- of <klant_id>/algemeen/<bestand>.

create schema if not exists private;

-- ---------- Tabellen ----------
create table public.klanten (
  id            uuid primary key default gen_random_uuid(),
  slug          text not null unique check (slug ~ '^[a-z0-9-]+$'),
  naam          text not null,
  intro         text,
  logo          text,
  afspraak      jsonb not null default '{}'::jsonb,
  gemaakt_op    timestamptz not null default now(),
  gewijzigd_op  timestamptz not null default now()
);

create table public.beheerders (
  user_id  uuid primary key references auth.users (id) on delete cascade,
  naam     text not null default 'Koekoek Creative'
);

-- Zolang de hash hier gelijk is aan de hash in auth.users, is het wachtwoord nog het
-- tijdelijke en geeft de database geen toegang. Kiest iemand een eigen wachtwoord, dan
-- verandert de hash in auth.users en gaat de toegang vanzelf open.
create table public.accounts (
  user_id         uuid primary key references auth.users (id) on delete cascade,
  tijdelijk_hash  text
);

create table public.leden (
  user_id     uuid not null references auth.users (id) on delete cascade,
  klant_id    uuid not null references public.klanten (id) on delete cascade,
  naam        text not null,
  email       text not null,
  gemaakt_op  timestamptz not null default now(),
  primary key (user_id, klant_id)
);
create index leden_klant on public.leden (klant_id);

create table public.items (
  id            uuid primary key default gen_random_uuid(),
  klant_id      uuid not null references public.klanten (id) on delete cascade,
  soort         text not null check (soort in ('planning', 'oplevering', 'actiepunt', 'logboek')),
  volgorde      integer not null default 0,
  live          boolean not null default false,
  data          jsonb not null check (jsonb_typeof(data) = 'object'),
  bron          text not null default 'portaal' check (bron in ('portaal', 'sync')),
  gemaakt_op    timestamptz not null default now(),
  gewijzigd_op  timestamptz not null default now()
);
create index items_klant on public.items (klant_id, soort, volgorde);

create table public.wijzigingen (
  item_id     uuid primary key references public.items (id) on delete cascade,
  klant_id    uuid not null references public.klanten (id) on delete cascade,
  data        jsonb not null check (jsonb_typeof(data) = 'object'),
  gemaakt_op  timestamptz not null default now()
);
create index wijzigingen_klant on public.wijzigingen (klant_id);

create table public.notities (
  item_id       uuid primary key references public.items (id) on delete cascade,
  klant_id      uuid not null references public.klanten (id) on delete cascade,
  tekst         text not null check (char_length(tekst) between 1 and 4000),
  gewijzigd_op  timestamptz not null default now()
);
create index notities_klant on public.notities (klant_id);

create table public.reacties (
  id          uuid primary key default gen_random_uuid(),
  klant_id    uuid not null references public.klanten (id) on delete cascade,
  item_id     uuid references public.items (id) on delete cascade,
  user_id     uuid not null default auth.uid() references auth.users (id) on delete cascade,
  naam        text not null default '',
  van_ons     boolean not null default false,
  tekst       text not null check (char_length(btrim(tekst)) between 1 and 4000),
  gemaakt_op  timestamptz not null default now()
);
create index reacties_klant on public.reacties (klant_id, gemaakt_op);

-- ---------- Wie ben ik ----------
-- Security definer, zodat de policies deze tabellen kunnen raadplegen zonder in zichzelf te lopen.
create function private.wachtwoord_gekozen() returns boolean
language sql stable security definer set search_path = '' as $$
  select not exists (
    select 1 from public.accounts a join auth.users u on u.id = a.user_id
    where a.user_id = (select auth.uid()) and a.tijdelijk_hash is not null
      and a.tijdelijk_hash = u.encrypted_password
  );
$$;

create function private.is_beheerder() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.beheerders b where b.user_id = (select auth.uid()))
     and private.wachtwoord_gekozen();
$$;

create function private.is_lid(p_klant uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.leden l where l.user_id = (select auth.uid()) and l.klant_id = p_klant)
     and private.wachtwoord_gekozen();
$$;

-- Mag de ingelogde gebruiker dit bestand uit de bucket `portaal` lezen?
create function private.mag_bestand(p_pad text) returns boolean
language plpgsql stable security definer set search_path = '' as $$
declare
  delen text[] := string_to_array(p_pad, '/');
  k uuid;
begin
  if coalesce(array_length(delen, 1), 0) < 3 then return false; end if;
  begin
    k := delen[1]::uuid;
  exception when others then
    return false;
  end;
  if private.is_beheerder() then return true; end if;
  if not private.is_lid(k) then return false; end if;
  if delen[2] = 'algemeen' then return true; end if;
  return exists (
    select 1 from public.items i
    where i.id::text = delen[2] and i.klant_id = k and i.live
  );
end;
$$;

-- ---------- Triggers ----------
create function private.raak_aan() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.gewijzigd_op := now();
  return new;
end;
$$;

-- Een interne notitie hoort nooit in de inhoud van een item: die staat in de tabel notities.
create function private.item_schoon() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.data := new.data - 'notitie';
  if tg_op = 'UPDATE' then
    new.klant_id := old.klant_id;
    new.soort := old.soort;
    new.gewijzigd_op := now();
  end if;
  return new;
end;
$$;

-- Naam en afzender van een reactie komen uit de database, niet uit wat de browser meestuurt.
create function private.reactie_invullen() returns trigger
language plpgsql security definer set search_path = '' as $$
declare
  u uuid := (select auth.uid());
begin
  if u is not null then
    new.user_id := u;
    new.gemaakt_op := now();
    if exists (select 1 from public.beheerders b where b.user_id = u) then
      new.van_ons := true;
      new.naam := (select b.naam from public.beheerders b where b.user_id = u);
    else
      new.van_ons := false;
      new.naam := coalesce((select l.naam from public.leden l where l.user_id = u and l.klant_id = new.klant_id), '');
    end if;
  end if;
  if new.item_id is not null and not exists (
    select 1 from public.items i where i.id = new.item_id and i.klant_id = new.klant_id
  ) then
    raise exception 'Dit item hoort niet bij deze klant';
  end if;
  return new;
end;
$$;

create trigger klanten_raak_aan before update on public.klanten
  for each row execute function private.raak_aan();
create trigger notities_raak_aan before update on public.notities
  for each row execute function private.raak_aan();
create trigger items_schoon before insert or update on public.items
  for each row execute function private.item_schoon();
create trigger reacties_invullen before insert on public.reacties
  for each row execute function private.reactie_invullen();

-- ---------- Rechten ----------
-- Niet ingelogd (anon) mag niets. Ingelogd mag alleen wat de policies hieronder toelaten.
revoke all on public.klanten, public.beheerders, public.leden, public.items, public.accounts,
              public.wijzigingen, public.notities, public.reacties from anon, authenticated;

grant select, insert, update, delete on public.klanten, public.leden, public.items,
      public.wijzigingen, public.notities to authenticated;
grant select on public.beheerders to authenticated;
grant select, insert, delete on public.reacties to authenticated;

grant all on public.klanten, public.beheerders, public.leden, public.items, public.accounts,
             public.wijzigingen, public.notities, public.reacties to service_role;

grant usage on schema private to authenticated, service_role;
revoke all on all functions in schema private from public;
grant execute on function private.is_beheerder(), private.is_lid(uuid), private.mag_bestand(text),
                         private.wachtwoord_gekozen()
  to authenticated, service_role;

alter table public.klanten     enable row level security;
alter table public.beheerders  enable row level security;
alter table public.leden       enable row level security;
alter table public.items       enable row level security;
alter table public.wijzigingen enable row level security;
alter table public.notities    enable row level security;
alter table public.reacties    enable row level security;
alter table public.accounts    enable row level security;   -- geen policies: alleen de geheime sleutel

-- klanten: een lid ziet zijn eigen klant, de beheerder ziet en wijzigt alles
create policy klanten_lezen on public.klanten for select to authenticated
  using ((select private.is_beheerder()) or private.is_lid(id));
create policy klanten_beheer on public.klanten for all to authenticated
  using ((select private.is_beheerder())) with check ((select private.is_beheerder()));

-- beheerders: je ziet alleen je eigen rij. Toevoegen kan alleen met de geheime sleutel.
create policy beheerders_eigen on public.beheerders for select to authenticated
  using (user_id = (select auth.uid()));

-- leden: je ziet alleen je eigen koppeling
create policy leden_eigen on public.leden for select to authenticated
  using (user_id = (select auth.uid()) or (select private.is_beheerder()));
create policy leden_beheer on public.leden for all to authenticated
  using ((select private.is_beheerder())) with check ((select private.is_beheerder()));

-- items: een lid ziet alleen wat live staat bij zijn eigen klant
create policy items_lezen on public.items for select to authenticated
  using ((select private.is_beheerder()) or (live and private.is_lid(klant_id)));
create policy items_beheer on public.items for all to authenticated
  using ((select private.is_beheerder())) with check ((select private.is_beheerder()));

-- wijzigingen en notities: alleen de beheerder
create policy wijzigingen_beheer on public.wijzigingen for all to authenticated
  using ((select private.is_beheerder())) with check ((select private.is_beheerder()));
create policy notities_beheer on public.notities for all to authenticated
  using ((select private.is_beheerder())) with check ((select private.is_beheerder()));

-- reacties: iedereen van de klant leest mee en mag reageren op wat live staat
create policy reacties_lezen on public.reacties for select to authenticated
  using (
    (select private.is_beheerder())
    or (private.is_lid(klant_id) and (
      item_id is null
      or exists (select 1 from public.items i where i.id = reacties.item_id and i.live)
    ))
  );
create policy reacties_plaatsen on public.reacties for insert to authenticated
  with check (
    user_id = (select auth.uid())
    and (
      (select private.is_beheerder())
      or (private.is_lid(klant_id) and (
        item_id is null
        or exists (select 1 from public.items i where i.id = reacties.item_id and i.live)
      ))
    )
  );
create policy reacties_weghalen on public.reacties for delete to authenticated
  using (user_id = (select auth.uid()) or (select private.is_beheerder()));

-- ---------- Acties vanuit het portaal ----------
-- Een actiepunt afvinken: de klant mag dat bij zijn eigen punten, de beheerder bij alle.
create function public.actiepunt_zetten(p_item uuid, p_klaar boolean) returns void
language plpgsql security definer set search_path = '' as $$
begin
  update public.items i
     set data = jsonb_set(i.data, '{status}', to_jsonb(case when p_klaar then 'klaar' else 'open' end))
   where i.id = p_item
     and i.soort = 'actiepunt'
     and (
       private.is_beheerder()
       or (i.live and private.is_lid(i.klant_id) and i.data ->> 'wie' = 'klant')
     );
  if not found then
    raise exception 'Dit actiepunt kun je niet aanpassen';
  end if;
end;
$$;

-- Een concept goedkeuren: de voorgestelde versie wordt de zichtbare versie.
create function public.goedkeuren(p_item uuid) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not private.is_beheerder() then
    raise exception 'Alleen een beheerder mag goedkeuren';
  end if;
  update public.items i
     set data = coalesce((select w.data from public.wijzigingen w where w.item_id = i.id), i.data),
         live = true
   where i.id = p_item;
  if not found then
    raise exception 'Item niet gevonden';
  end if;
  delete from public.wijzigingen w where w.item_id = p_item;
end;
$$;

-- Wie ben ik: de eerste vraag van het portaal na het inloggen.
create function public.ik() returns jsonb
language sql stable security definer set search_path = '' as $$
  select jsonb_build_object(
    'tijdelijk', not private.wachtwoord_gekozen(),
    'beheerder', exists (select 1 from public.beheerders b where b.user_id = (select auth.uid())),
    'naam', coalesce(
      (select b.naam from public.beheerders b where b.user_id = (select auth.uid())),
      (select l.naam from public.leden l where l.user_id = (select auth.uid()) order by l.gemaakt_op limit 1),
      '')
  );
$$;

-- ALLEEN met de geheime sleutel: markeer het huidige wachtwoord van een account als tijdelijk.
create function public.srv_tijdelijk(p_user uuid) returns void
language sql security definer set search_path = '' as $$
  insert into public.accounts (user_id, tijdelijk_hash)
  select u.id, u.encrypted_password from auth.users u where u.id = p_user
  on conflict (user_id) do update set tijdelijk_hash = excluded.tijdelijk_hash;
$$;

revoke all on function public.actiepunt_zetten(uuid, boolean), public.goedkeuren(uuid),
                       public.ik(), public.srv_tijdelijk(uuid) from public, anon, authenticated;
grant execute on function public.actiepunt_zetten(uuid, boolean), public.goedkeuren(uuid), public.ik()
  to authenticated, service_role;
grant execute on function public.srv_tijdelijk(uuid) to service_role;

-- ---------- Bestanden ----------
insert into storage.buckets (id, name, public)
values ('portaal', 'portaal', false)
on conflict (id) do nothing;

create policy portaal_lezen on storage.objects for select to authenticated
  using (bucket_id = 'portaal' and private.mag_bestand(name));
create policy portaal_beheer on storage.objects for all to authenticated
  using (bucket_id = 'portaal' and (select private.is_beheerder()))
  with check (bucket_id = 'portaal' and (select private.is_beheerder()));

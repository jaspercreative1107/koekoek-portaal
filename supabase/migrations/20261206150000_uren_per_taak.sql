-- Uren per taak: gewerkt en facturabel, ingevuld door de beheerder bij het afvinken van een taak.
-- Alleen de beheerder ziet en wijzigt dit; de klant ziet het nooit (net als notities).

create table public.uren (
  item_id       uuid primary key references public.items (id) on delete cascade,
  klant_id      uuid not null references public.klanten (id) on delete cascade,
  gewerkt       numeric(6,2) check (gewerkt is null or (gewerkt >= 0 and gewerkt <= 1000)),
  facturabel    numeric(6,2) check (facturabel is null or (facturabel >= 0 and facturabel <= 1000)),
  gewijzigd_op  timestamptz not null default now()
);
create index uren_klant on public.uren (klant_id);

create trigger uren_raak_aan before update on public.uren
  for each row execute function private.raak_aan();

revoke all on public.uren from anon, authenticated;
grant select, insert, update, delete on public.uren to authenticated;
grant all on public.uren to service_role;

alter table public.uren enable row level security;
create policy uren_beheer on public.uren for all to authenticated
  using ((select private.is_beheerder())) with check ((select private.is_beheerder()));

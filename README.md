# Klantportaal Koekoek Creative

De pagina waarop klanten van Koekoek Creative inloggen en zien wat er voor hen is gedaan.

- `index.html`, `app.js`: de pagina. Inloggen met e-mailadres en wachtwoord.
- `supabase/migrations/`: de tabellen en de toegangsregels van de database. Supabase voert een nieuwe migratie door bij een push naar `main`.
- `<klant>/index.html`: de oude, versleutelde pagina per klant. Verdwijnt als de klant is overgezet.

Niets in deze repo is met de hand geschreven: alles komt uit `shared/klantportaal/` in de PPC OS-hub en wordt hier neergezet door `portaal.mjs app --publiceer`. In deze repo staan geen klantgegevens en geen geheime sleutels.

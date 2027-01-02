/* ==========================================================================
   Klantportaal Koekoek Creative. Eén pagina voor alle klanten.

   - Inloggen met e-mailadres en wachtwoord via Supabase Auth. Geen bibliotheek en geen
     CDN: gewone fetch, zodat de Content-Security-Policy alleen eigen scripts toelaat.
   - De sleutel hieronder is de PUBLIEKE sleutel. Daar kan niemand iets mee lezen of
     schrijven zonder in te loggen: de database bepaalt per rij wie wat mag zien
     (zie supabase/migrations). Wat hier in de browser staat, bepaalt dus niets.
   - Alles wat uit de database komt gaat als tekst de pagina in (h() hieronder),
     nooit als HTML.
   ========================================================================== */
'use strict';

const CFG = { url: 'https://pswmlgtovjkrmuekropx.supabase.co', key: 'sb_publishable_5cZ0w1tS27jSHBWGu83-BA_aGMKj6iS' };
const KOEKOEK = 'data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyBpZD0iTGFhZ18yIiBkYXRhLW5hbWU9IkxhYWcgMiIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB2aWV3Qm94PSIwIDAgMTA4LjkyIDE1LjQxIj4KICA8ZGVmcz4KICAgIDxzdHlsZT4KICAgICAgLmNscy0xIHsKICAgICAgICBmaWxsOiAjZmZmOwogICAgICB9CiAgICA8L3N0eWxlPgogIDwvZGVmcz4KICA8ZyBpZD0iTGFhZ18xLTIiIGRhdGEtbmFtZT0iTGFhZyAxIj4KICAgIDxnPgogICAgICA8Zz4KICAgICAgICA8cGF0aCBjbGFzcz0iY2xzLTEiIGQ9Ik0yOC41NiwxMy45MWMtLjA3LS4wNy0uMTEtLjE2LS4xMS0uMjZWMi40YzAtLjEuMDQtLjE5LjExLS4yNi4wNy0uMDcuMTYtLjExLjI2LS4xMWgyLjM0Yy4xLDAsLjE5LjA0LjI2LjExLjA3LjA3LjExLjE2LjExLjI2djMuNDZjMCwuMDUuMDMuMDkuMDguMTEuMDUuMDIuMDkuMDEuMTItLjAzbDMuMjctMy42M2MuMTYtLjE4LjM3LS4yOC42MS0uMjhoMy4yM2MuMDcsMCwuMTIuMDMuMTUuMXMuMDIuMTMtLjAzLjE4bC00LjI3LDQuNjRjLS4wNi4wNy0uMDkuMTUtLjEuMjQsMCwuMDkuMDIuMTcuMDcuMjRsNC41OCw2LjNjLjA1LjA2LjA2LjEzLjAyLjE5LS4wNC4wNy0uMDkuMS0uMTguMWgtMy4wN2MtLjExLDAtLjIyLS4wMy0uMzMtLjA4LS4xMS0uMDYtLjE5LS4xMy0uMjUtLjIxbC0yLjktMy45OGMtLjA1LS4wNi0uMTItLjA5LS4xOS0uMS0uMDgsMC0uMTQuMDItLjE5LjA4bC0uNDEuNDVjLS4xMy4xNS0uMi4zMy0uMi41NHYyLjk0YzAsLjEtLjA0LjE5LS4xMS4yNi0uMDcuMDctLjE2LjExLS4yNi4xMWgtMi4zNGMtLjEsMC0uMTktLjA0LS4yNi0uMTFaIi8+CiAgICAgICAgPHBhdGggY2xhc3M9ImNscy0xIiBkPSJNNDIuNDksMTMuNzVjLS43Ny0uMzMtMS40NS0uNzctMi4wMy0xLjM0LS41OC0uNTYtMS4wNC0xLjIyLTEuMzgtMS45OC0uMzQtLjc1LS41MS0xLjU2LS41MS0yLjQycy4xNy0xLjY3LjUxLTIuNDJjLjM0LS43NS44LTEuNDEsMS4zOC0xLjk4LjU4LS41NiwxLjI1LTEuMDEsMi4wMy0xLjM0czEuNTktLjQ5LDIuNDUtLjQ5LDEuNjkuMTYsMi40Ny40OSwxLjQ1Ljc3LDIuMDMsMS4zNGMuNTguNTYsMS4wMywxLjIyLDEuMzcsMS45OC4zMy43NS41LDEuNTYuNSwyLjQycy0uMTcsMS42Ny0uNSwyLjQyYy0uMzMuNzUtLjc5LDEuNDEtMS4zNywxLjk4LS41OC41Ni0xLjI2LDEuMDEtMi4wMywxLjM0cy0xLjYuNDktMi40Ny40OS0xLjY4LS4xNi0yLjQ1LS40OVpNNDMuNjcsNS4wMmMtLjM5LjE3LS43NC40LTEuMDQuNjktLjMuMjktLjUzLjY0LS43LDEuMDQtLjE3LjQtLjI1LjgyLS4yNSwxLjI4cy4wOC44OC4yNSwxLjI4Yy4xNy40LjQuNzUuNywxLjA0LjMuMjkuNjQuNTIsMS4wNC42OS4zOS4xNy44Mi4yNSwxLjI3LjI1cy44OS0uMDgsMS4yOC0uMjUuNzQtLjQsMS4wMy0uNjljLjI5LS4yOS41Mi0uNjQuNjktMS4wNC4xNy0uNC4yNS0uODIuMjUtMS4yOHMtLjA4LS44OC0uMjUtMS4yOGMtLjE3LS40LS40LS43NS0uNjktMS4wNC0uMjktLjI5LS42NC0uNTItMS4wMy0uNjlzLS44Mi0uMjUtMS4yOC0uMjUtLjg3LjA4LTEuMjcuMjVaIi8+CiAgICAgICAgPHBhdGggY2xhc3M9ImNscy0xIiBkPSJNNTIuNjgsMTMuOTFjLS4wNy0uMDctLjExLS4xNi0uMTEtLjI2VjIuNGMwLS4xLjA0LS4xOS4xMS0uMjYuMDctLjA3LjE2LS4xMS4yNi0uMTFoOC40N2MuMSwwLC4xOS4wNC4yNi4xMXMuMTEuMTYuMTEuMjZ2Mi4yNGMwLC4xLS4wNC4xOS0uMTEuMjYtLjA3LjA3LS4xNi4xMS0uMjYuMTFoLTUuNDZjLS4wOCwwLS4xNS4wMy0uMjIuMDlzLS4wOS4xMy0uMDkuMjJ2MS4xMWMwLC4wOC4wMy4xNS4wOS4yMnMuMTMuMDkuMjIuMDloNC4zNmMuMSwwLC4xOS4wNC4yNi4xMS4wNy4wNy4xMS4xNi4xMS4yNnYyLjA0YzAsLjEtLjA0LjE5LS4xMS4yNi0uMDcuMDctLjE2LjExLS4yNi4xMWgtNC4zNmMtLjA4LDAtLjE1LjAzLS4yMi4wOXMtLjA5LjEzLS4wOS4yMnYuOTJjMCwuMDguMDMuMTUuMDkuMjJzLjEzLjA5LjIyLjA5aDUuNDZjLjEsMCwuMTkuMDQuMjYuMTEuMDcuMDcuMTEuMTYuMTEuMjZ2Mi4yM2MwLC4xLS4wNC4xOS0uMTEuMjYtLjA3LjA3LS4xNi4xMS0uMjYuMTFoLTguNDdjLS4xLDAtLjE5LS4wNC0uMjYtLjExWiIvPgogICAgICAgIDxwYXRoIGNsYXNzPSJjbHMtMSIgZD0iTTYzLjM4LDEzLjkxYy0uMDctLjA3LS4xMS0uMTYtLjExLS4yNlYyLjRjMC0uMS4wNC0uMTkuMTEtLjI2LjA3LS4wNy4xNi0uMTEuMjYtLjExaDIuMzRjLjEsMCwuMTkuMDQuMjYuMTEuMDcuMDcuMTEuMTYuMTEuMjZ2My40NmMwLC4wNS4wMy4wOS4wOC4xMS4wNS4wMi4wOS4wMS4xMi0uMDNsMy4yNy0zLjYzYy4xNi0uMTguMzctLjI4LjYxLS4yOGgzLjIzYy4wNywwLC4xMi4wMy4xNS4xLjAzLjA3LjAyLjEzLS4wMy4xOGwtNC4yNyw0LjY0Yy0uMDYuMDctLjEuMTUtLjEuMjRzLjAyLjE3LjA3LjI0bDQuNTgsNi4zYy4wNS4wNi4wNi4xMy4wMi4xOS0uMDQuMDctLjA5LjEtLjE4LjFoLTMuMDdjLS4xMSwwLS4yMi0uMDMtLjMzLS4wOC0uMTEtLjA2LS4xOS0uMTMtLjI1LS4yMWwtMi45LTMuOThjLS4wNS0uMDYtLjEyLS4wOS0uMTktLjEtLjA4LDAtLjE0LjAyLS4xOS4wOGwtLjQxLjQ1Yy0uMTMuMTUtLjIuMzMtLjIuNTR2Mi45NGMwLC4xLS4wNC4xOS0uMTEuMjZzLS4xNi4xMS0uMjYuMTFoLTIuMzRjLS4xLDAtLjE5LS4wNC0uMjYtLjExWiIvPgogICAgICAgIDxwYXRoIGNsYXNzPSJjbHMtMSIgZD0iTTc3LjMxLDEzLjc1Yy0uNzctLjMzLTEuNDUtLjc3LTIuMDMtMS4zNC0uNTgtLjU2LTEuMDQtMS4yMi0xLjM4LTEuOTgtLjM0LS43NS0uNTEtMS41Ni0uNTEtMi40MnMuMTctMS42Ny41MS0yLjQyYy4zNC0uNzUuOC0xLjQxLDEuMzgtMS45OC41OC0uNTYsMS4yNi0xLjAxLDIuMDMtMS4zNC43Ny0uMzMsMS41OS0uNDksMi40NS0uNDlzMS42OS4xNiwyLjQ3LjQ5LDEuNDUuNzcsMi4wMywxLjM0Yy41OC41NiwxLjAzLDEuMjIsMS4zNywxLjk4LjMzLjc1LjUsMS41Ni41LDIuNDJzLS4xNywxLjY3LS41LDIuNDJjLS4zMy43NS0uNzksMS40MS0xLjM3LDEuOTgtLjU4LjU2LTEuMjYsMS4wMS0yLjAzLDEuMzRzLTEuNi40OS0yLjQ3LjQ5LTEuNjgtLjE2LTIuNDUtLjQ5Wk03OC40OSw1LjAyYy0uMzkuMTctLjc0LjQtMS4wNC42OS0uMy4yOS0uNTMuNjQtLjcsMS4wNHMtLjI1LjgyLS4yNSwxLjI4LjA4Ljg4LjI1LDEuMjguNC43NS43LDEuMDRjLjMuMjkuNjQuNTIsMS4wNC42OXMuODIuMjUsMS4yNy4yNS44OS0uMDgsMS4yOC0uMjUuNzQtLjQsMS4wMy0uNjljLjI5LS4yOS41Mi0uNjQuNjktMS4wNC4xNy0uNC4yNS0uODIuMjUtMS4yOHMtLjA4LS44OC0uMjUtMS4yOGMtLjE3LS40LS40LS43NS0uNjktMS4wNC0uMjktLjI5LS42NC0uNTItMS4wMy0uNjlzLS44Mi0uMjUtMS4yOC0uMjUtLjg3LjA4LTEuMjcuMjVaIi8+CiAgICAgICAgPHBhdGggY2xhc3M9ImNscy0xIiBkPSJNODcuNSwxMy45MWMtLjA3LS4wNy0uMTEtLjE2LS4xMS0uMjZWMi40YzAtLjEuMDQtLjE5LjExLS4yNi4wNy0uMDcuMTYtLjExLjI2LS4xMWg4LjQ3Yy4xLDAsLjE5LjA0LjI2LjExcy4xMS4xNi4xMS4yNnYyLjI0YzAsLjEtLjA0LjE5LS4xMS4yNi0uMDcuMDctLjE2LjExLS4yNi4xMWgtNS40NmMtLjA4LDAtLjE1LjAzLS4yMi4wOXMtLjA5LjEzLS4wOS4yMnYxLjExYzAsLjA4LjAzLjE1LjA5LjIycy4xMy4wOS4yMi4wOWg0LjM2Yy4xLDAsLjE5LjA0LjI2LjExLjA3LjA3LjExLjE2LjExLjI2djIuMDRjMCwuMS0uMDQuMTktLjExLjI2LS4wNy4wNy0uMTYuMTEtLjI2LjExaC00LjM2Yy0uMDgsMC0uMTUuMDMtLjIyLjA5cy0uMDkuMTMtLjA5LjIydi45MmMwLC4wOC4wMy4xNS4wOS4yMnMuMTMuMDkuMjIuMDloNS40NmMuMSwwLC4xOS4wNC4yNi4xMS4wNy4wNy4xMS4xNi4xMS4yNnYyLjIzYzAsLjEtLjA0LjE5LS4xMS4yNi0uMDcuMDctLjE2LjExLS4yNi4xMWgtOC40N2MtLjEsMC0uMTktLjA0LS4yNi0uMTFaIi8+CiAgICAgICAgPHBhdGggY2xhc3M9ImNscy0xIiBkPSJNOTguMTksMTMuOTFjLS4wNy0uMDctLjExLS4xNi0uMTEtLjI2VjIuNGMwLS4xLjA0LS4xOS4xMS0uMjYuMDctLjA3LjE2LS4xMS4yNi0uMTFoMi4zNGMuMSwwLC4xOS4wNC4yNi4xMS4wNy4wNy4xMS4xNi4xMS4yNnYzLjQ2YzAsLjA1LjAzLjA5LjA4LjExLjA1LjAyLjA5LjAxLjEyLS4wM2wzLjI3LTMuNjNjLjE2LS4xOC4zNy0uMjguNjEtLjI4aDMuMjNjLjA3LDAsLjEyLjAzLjE1LjEuMDMuMDcuMDIuMTMtLjAzLjE4bC00LjI3LDQuNjRjLS4wNi4wNy0uMS4xNS0uMS4yNHMuMDIuMTcuMDcuMjRsNC41OCw2LjNjLjA1LjA2LjA2LjEzLjAyLjE5LS4wNC4wNy0uMDkuMS0uMTguMWgtMy4wN2MtLjExLDAtLjIyLS4wMy0uMzMtLjA4LS4xMS0uMDYtLjE5LS4xMy0uMjUtLjIxbC0yLjktMy45OGMtLjA1LS4wNi0uMTItLjA5LS4xOS0uMS0uMDgsMC0uMTQuMDItLjE5LjA4bC0uNDEuNDVjLS4xMy4xNS0uMi4zMy0uMi41NHYyLjk0YzAsLjEtLjA0LjE5LS4xMS4yNnMtLjE2LjExLS4yNi4xMWgtMi4zNGMtLjEsMC0uMTktLjA0LS4yNi0uMTFaIi8+CiAgICAgIDwvZz4KICAgICAgPGc+CiAgICAgICAgPHBhdGggY2xhc3M9ImNscy0xIiBkPSJNMjAuNTgsMi44OWMtLjEyLTEuMzctMS4xMy0yLjQ5LTIuNDUtMi43OS0uMTctLjA3LS4zOS0uMS0uNjktLjEtMi45MiwwLTQuODIsMi44OS00LjgyLDIuODlsMi4zOCwyLjM0LjAzLS4wM2MuNTguNjksMS40NSwxLjEzLDIuNDIsMS4xMy42NCwwLDEuMjMtLjE5LDEuNzItLjUydjEuNTJjMCwxLjg2LTIuODMsMy4zNC0zLjkyLDMuNzZsLTEuMDQuMzksMy45MiwzLjkyaDIuMDJsLTMuNDItMy40MmMxLjQyLS43MiwzLjg2LTIuMzEsMy44Ni00LjY1VjIuODloLS4wMVoiLz4KICAgICAgICA8cGF0aCBjbGFzcz0iY2xzLTEiIGQ9Ik0xMS45MywxMS4xNmgtNy41NmMwLDEuNzUsMS44NCwyLjg4LDMuNCwyLjA5bDIuNzctMS40LDMuNTUsMy41NWgyLjAybC00LjIzLTQuMjMuMDQtLjAyWiIvPgogICAgICAgIDxwYXRoIGNsYXNzPSJjbHMtMSIgZD0iTTAsMTAuMjZzOC44MS01LjA1LDE1LjAzLTUuMDV2MS4wNGMwLDIuMjEtMS43OSw0LjAxLTQuMDEsNC4wMUgwWiIvPgogICAgICA8L2c+CiAgICA8L2c+CiAgPC9nPgo8L3N2Zz4=';
const KOEKOEK_BEELD = 'data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyBpZD0iTGFhZ18yIiBkYXRhLW5hbWU9IkxhYWcgMiIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB2aWV3Qm94PSIwIDAgMjAuNiAxNS40MSI+CiAgPGRlZnM+CiAgICA8c3R5bGU+CiAgICAgIC5jbHMtMSB7CiAgICAgICAgZmlsbDogI2ZmZjsKICAgICAgfQogICAgPC9zdHlsZT4KICA8L2RlZnM+CiAgPGcgaWQ9IkxhYWdfMS0yIiBkYXRhLW5hbWU9IkxhYWcgMSI+CiAgICA8Zz4KICAgICAgPHBhdGggY2xhc3M9ImNscy0xIiBkPSJNMjAuNTgsMi44OWMtLjEyLTEuMzctMS4xMy0yLjQ5LTIuNDUtMi43OS0uMTctLjA3LS4zOS0uMS0uNjktLjEtMi45MiwwLTQuODIsMi44OS00LjgyLDIuODlsMi4zOCwyLjM0LjAzLS4wM2MuNTguNjksMS40NSwxLjEzLDIuNDIsMS4xMy42NCwwLDEuMjMtLjE5LDEuNzItLjUydjEuNTJjMCwxLjg2LTIuODMsMy4zNC0zLjkyLDMuNzZsLTEuMDQuMzksMy45MiwzLjkyaDIuMDJsLTMuNDItMy40MmMxLjQyLS43MiwzLjg2LTIuMzEsMy44Ni00LjY1VjIuODloLS4wMVoiLz4KICAgICAgPHBhdGggY2xhc3M9ImNscy0xIiBkPSJNMTEuOTMsMTEuMTZoLTcuNTZjMCwxLjc1LDEuODQsMi44OCwzLjQsMi4wOWwyLjc3LTEuNCwzLjU1LDMuNTVoMi4wMmwtNC4yMy00LjIzLjA0LS4wMloiLz4KICAgICAgPHBhdGggY2xhc3M9ImNscy0xIiBkPSJNMCwxMC4yNnM4LjgxLTUuMDUsMTUuMDMtNS4wNXYxLjA0YzAsMi4yMS0xLjc5LDQuMDEtNC4wMSw0LjAxSDBaIi8+CiAgICA8L2c+CiAgPC9nPgo8L3N2Zz4=';
const MAIL = 'jasper@koekoekcreative.nl';
const OPSLAG = 'portaal-sessie';
const BUCKET = 'portaal';

const MAANDEN = ['januari','februari','maart','april','mei','juni','juli','augustus','september','oktober','november','december'];
const DAGEN = ['zondag','maandag','dinsdag','woensdag','donderdag','vrijdag','zaterdag'];
const STATUS = {klaar:'Klaar', bezig:'Bezig', gepland:'Gepland', onhold:'On hold'};
const LIJST = {planning:'planning', oplevering:'opleveringen', actiepunt:'actiepunten', logboek:'logboek'};
const SOORTNAAM = {planning:'Taak', oplevering:'Oplevering', actiepunt:'Actiepunt', logboek:'Logboek'};

// Lijniconen, 24 x 24, geen vulling
const ICOON = {
  overzicht: '<rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/>',
  opleveringen: '<path d="M14 3H6v18h12V7z"/><path d="M14 3v4h4"/><path d="M9 14.2l2 2 4-4.2"/>',
  planning: '<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  actiepunten: '<circle cx="12" cy="12" r="8.5"/><path d="M8.4 12.3l2.4 2.4 4.8-5"/>',
  logboek: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  concepten: '<path d="M2.5 12s3.5-6.5 9.5-6.5 9.5 6.5 9.5 6.5-3.5 6.5-9.5 6.5S2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>',
  map: '<path d="M3.5 7.5a2 2 0 0 1 2-2h4l2 2h7a2 2 0 0 1 2 2v7.5a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"/>',
  mail: '<rect x="3.5" y="5.5" width="17" height="13" rx="2"/><path d="M4.2 7.2l7.8 6 7.8-6"/>'
};
const PAGINAS = [
  ['overzicht', 'Overzicht', 'Overzicht'],
  ['planning', 'Planning en uren', 'Planning'],
  ['opleveringen', 'Opleveringen', 'Opgeleverd'],
  ['actiepunten', 'Actiepunten', 'Acties'],
  ['logboek', 'Logboek', 'Logboek'],
  ['concepten', 'Concepten', 'Concept']
];

const num = v => v.toLocaleString('nl-NL', {maximumFractionDigits:2});
const eur = v => '€ ' + v.toLocaleString('nl-NL', {maximumFractionDigits:2});
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const maandNaam = m => MAANDEN[+m.slice(5,7) - 1] + ' ' + m.slice(0,4);
const dag = d => { const t = new Date(+d.slice(0,4), +d.slice(5,7) - 1, +d.slice(8,10));
  return DAGEN[t.getDay()] + ' ' + t.getDate() + ' ' + MAANDEN[t.getMonth()] + ' ' + t.getFullYear(); };
const kort = d => +d.slice(8,10) + ' ' + MAANDEN[+d.slice(5,7) - 1];
const iso = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2,'0') + '-' + String(d.getDate()).padStart(2,'0');
const moment = t => { const d = new Date(t); return isNaN(d) ? '' : d.getDate() + ' ' + MAANDEN[d.getMonth()] + ', ' + String(d.getHours()).padStart(2,'0') + ':' + String(d.getMinutes()).padStart(2,'0'); };
// Alleen gewone weblinks en maillinks worden een link. Al het andere niet.
const link = u => /^(https?:\/\/|mailto:)/i.test(u || '') ? u : null;
// Zelfde regel als in portaal.mjs: zo heet een bestand in de opslag.
const veilig = pad => String(pad).split('/').pop().replace(/[^A-Za-z0-9._-]+/g, '-');

function h(tag, attrs, ...kids){
  const el = document.createElement(tag);
  for (const [k,v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k === 'class') el.className = v; else el.setAttribute(k, v === true ? '' : v);
  }
  for (const kid of kids.flat(Infinity)) {
    if (kid == null || kid === false) continue;
    el.append(kid.nodeType ? kid : document.createTextNode(String(kid)));
  }
  return el;
}
function icoon(naam){
  const s = h('span');
  s.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + ICOON[naam] + '</svg>';   // vaste tekst uit ICOON
  return s.firstChild;
}
const knop = (tekst, klasse, doen) => { const b = h('button', {class:klasse, type:'button'}, tekst); b.addEventListener('click', ev => doen(ev, b)); return b; };

// ---------- Sessie en database ----------
let SESSIE = null;
const leesSessie = () => { try { return JSON.parse(localStorage.getItem(OPSLAG)); } catch (e) { return null; } };
function bewaarSessie(s){
  SESSIE = s;
  try { if (s) localStorage.setItem(OPSLAG, JSON.stringify(s)); else localStorage.removeItem(OPSLAG); } catch (e) { /* opslag dicht */ }
}
const zetSessie = j => bewaarSessie({
  access_token: j.access_token, refresh_token: j.refresh_token,
  expires_at: j.expires_at || Math.floor(Date.now() / 1000) + (j.expires_in || 3600),
  user: { id: j.user.id, email: j.user.email }
});

async function ruw(pad, opties, token){
  opties = opties || {};
  let r;
  try {
    r = await fetch(CFG.url + pad, {
      method: opties.method || 'GET',
      headers: Object.assign({ apikey: CFG.key },
        token ? { Authorization: 'Bearer ' + token } : {},
        opties.body !== undefined ? { 'Content-Type': 'application/json' } : {},
        opties.headers || {}),
      body: opties.body !== undefined ? JSON.stringify(opties.body) : undefined
    });
  } catch (e) {
    throw Object.assign(new Error('Geen verbinding. Controleer je internet en probeer het opnieuw.'), {netwerk:true});
  }
  const t = await r.text();
  let j = null;
  try { j = t ? JSON.parse(t) : null; } catch (e) { j = null; }
  if (!r.ok) throw Object.assign(new Error((j && (j.message || j.msg || j.error_description)) || 'Er ging iets mis (' + r.status + ')'),
    { status: r.status, code: j && (j.error_code || j.code) });
  return j;
}

let verversBezig = null;
async function token(){
  if (!SESSIE) throw Object.assign(new Error('Niet ingelogd'), {uit:true});
  const geldig = s => s && s.expires_at - Date.now() / 1000 > 60;
  if (geldig(SESSIE)) return SESSIE.access_token;
  if (!verversBezig) verversBezig = (async () => {
    const elders = leesSessie();                       // een ander tabblad kan net ververst hebben
    if (geldig(elders)) { SESSIE = elders; return; }
    try { zetSessie(await ruw('/auth/v1/token?grant_type=refresh_token', {method:'POST', body:{refresh_token: SESSIE.refresh_token}})); }
    catch (e) { if (!e.netwerk) { bewaarSessie(null); e.uit = true; } throw e; }
  })().finally(() => { verversBezig = null; });
  await verversBezig;
  return SESSIE.access_token;
}
async function api(pad, opties){
  try { return await ruw(pad, opties, await token()); }
  catch (e) { if (e.status === 401) { bewaarSessie(null); e.uit = true; } throw e; }
}
const db = {
  async lees(tabel, q){
    const uit = [];
    for (let van = 0; ; van += 1000) {
      const deel = await api('/rest/v1/' + tabel + '?' + q + '&limit=1000&offset=' + van);
      uit.push(...deel);
      if (deel.length < 1000) return uit;
    }
  },
  nieuw: (tabel, rij) => api('/rest/v1/' + tabel, {method:'POST', body:rij, headers:{Prefer:'return=representation'}}),
  zet: (tabel, rij, sleutel) => api('/rest/v1/' + tabel + '?on_conflict=' + sleutel, {method:'POST', body:rij, headers:{Prefer:'resolution=merge-duplicates,return=minimal'}}),
  wijzig: (tabel, filter, velden) => api('/rest/v1/' + tabel + '?' + filter, {method:'PATCH', body:velden, headers:{Prefer:'return=minimal'}}),
  weg: (tabel, filter) => api('/rest/v1/' + tabel + '?' + filter, {method:'DELETE'}),
  rpc: (naam, params) => api('/rest/v1/rpc/' + naam, {method:'POST', body:params || {}})
};

// ---------- Gegevens ----------
let IK = null, KLANTEN = [], K = null, D = null;
let RIJEN = [], W = {}, V = {}, N = {}, R = [], U = {};
let ALS_KLANT = false, BIJGEWERKT = '', VANDAAG = iso(new Date()), GELADEN = 0;
const beheer = () => !!(IK && IK.beheerder && !ALS_KLANT);
const rij = id => RIJEN.find(r => r.id === id);

async function laad(){
  const f = 'klant_id=eq.' + K.id;
  const [items, reacties, wijz, notities] = await Promise.all([
    db.lees('items', 'select=*&' + f + '&order=volgorde,gemaakt_op'),
    db.lees('reacties', 'select=*&' + f + '&order=gemaakt_op'),
    IK.beheerder ? db.lees('wijzigingen', 'select=*&' + f) : [],
    IK.beheerder ? db.lees('notities', 'select=*&' + f) : []
  ]);
  RIJEN = items; R = reacties;
  W = Object.fromEntries(wijz.map(w => [w.item_id, w]));
  N = Object.fromEntries(notities.map(n => [n.item_id, n.tekst]));
  // Uren per taak (alleen beheerder). Ontbreekt de tabel nog, dan werkt de rest gewoon door.
  U = {};
  if (IK.beheerder) try { (await db.lees('uren', 'select=*&' + f)).forEach(u => { U[u.item_id] = u; }); } catch (e) { if (e.uit) throw e; }
  GELADEN = Date.now(); VANDAAG = iso(new Date());
  bouw();
  await bestanden();
}

// Van rijen uit de database naar het model waar de pagina's mee tekenen.
function bouw(){
  const a = K.afspraak && Object.keys(K.afspraak).length ? structuredClone(K.afspraak) : null;
  D = { klant: K.naam, intro: K.intro, logo: K.logo, afspraak: a, planning: [], opleveringen: [], actiepunten: [], logboek: [] };
  V = {};
  for (const r of RIJEN) {
    if (!r.live && !beheer()) continue;
    D[LIJST[r.soort]].push(Object.assign(structuredClone(r.data), { id: r.id, _concept: !r.live, _wijziging: beheer() && !!W[r.id] }));
    if (beheer() && W[r.id]) V[r.id] = Object.assign(structuredClone(W[r.id].data), { id: r.id, _concept: true });
  }
  const tijden = RIJEN.filter(r => r.live).map(r => r.gewijzigd_op).sort();
  BIJGEWERKT = tijden.length ? iso(new Date(tijden.pop())) : '';
}

// Afbeeldingen en het voorstel staan in de afgeschermde opslag. De database geeft per bestand
// een tijdelijke link, alleen als de ingelogde gebruiker het bestand mag zien.
async function bestanden(){
  const lijst = [];
  const neem = (b, map) => { if (b && b.bestand) lijst.push([b, K.id + '/' + map + '/' + veilig(b.bestand)]); };
  const perItem = x => {
    if (x.taak) [x.taak.beeld].concat(x.taak.beelden || [], (x.taak.videos || []).flatMap(v => [v, v.poster]), trechterBeelden(x.taak)).forEach(b => neem(b, x.id));
    neem(x.beeld, x.id);
  };
  D.planning.forEach(perItem); D.logboek.forEach(perItem); Object.values(V).forEach(perItem);
  if (D.afspraak) neem(D.afspraak.document, 'algemeen');
  if (!lijst.length) return;
  try {
    const uit = await api('/storage/v1/object/sign/' + BUCKET, {method:'POST', body:{expiresIn: 7200, paths: lijst.map(x => x[1])}});
    (uit || []).forEach((s, i) => { if (s && s.signedURL) lijst[i][0].src = CFG.url + '/storage/v1' + s.signedURL; });
  } catch (e) { if (e.uit) throw e; }
}

// ---------- Bouwstenen ----------
const chip = (status, tekst) => h('span', {class:'chip ' + status}, tekst || STATUS[status]);
const merk = x => !beheer() ? null : x._concept ? h('span', {class:'chip concept'}, 'Concept') : x._wijziging ? h('span', {class:'chip concept'}, 'Wijziging klaar') : null;
const openPunten = wie => D.actiepunten.filter(p => !p._concept && p.status !== 'klaar' && (wie === 'klant') === (p.wie === 'klant'));
const logNieuwsteEerst = () => [...D.logboek].reverse().sort((a,b) => b.datum.localeCompare(a.datum));
const meer = (tekst, pagina) => knop(tekst, 'meer', () => ga(pagina));
const kaartKop = (titel, extra) => h('div', {class:'card-kop'}, h('h2', null, titel), extra);
const aantalConcepten = () => RIJEN.filter(r => !r.live || W[r.id]).length;

function urenStand(){
  const a = D.afspraak, log = D.logboek.filter(e => !e._concept);
  if (!a || !a.maanden || !a.maanden.length) return null;
  const plan = D.planning.filter(p => !p._concept && p.facturabel);
  // Gewerkte uren van een maand = uren in het logboek + facturabele uren van afgevinkte taken in die maand.
  const som = f => log.filter(e => f(e.datum)).reduce((s,e) => s + (e.uren || 0), 0) + plan.filter(p => f(p.maand)).reduce((s,p) => s + p.facturabel, 0);
  const vandaag = VANDAAG.slice(0,7);
  // Een gefactureerde maand zonder urenafspraak telt niet mee voor de urentegels.
  const metUren = a.maanden.filter(x => x.uren != null);
  if (!metUren.length) return null;
  const m = [...metUren].reverse().find(x => x.maand <= vandaag) || metUren[0];
  const mensen = {};
  log.filter(e => e.uren && e.datum.startsWith(m.maand)).forEach(e => { const w = e.wie || 'Jasper'; mensen[w] = (mensen[w] || 0) + e.uren; });
  plan.filter(p => p.maand === m.maand).forEach(p => { mensen.Jasper = (mensen.Jasper || 0) + p.facturabel; });
  // Werk dat los van de uren voor een vast bedrag is verkocht (taak.prijs).
  const extra = f => D.planning.filter(p => !p._concept && p.taak && p.taak.prijs && f(p.maand)).reduce((s,p) => s + p.taak.prijs, 0);
  return { a, m, mensen, aantal: metUren.length,
    extra: extra(k => metUren.some(x => x.maand === k)), extraMaand: k => extra(d => d === k),
    gewerkt: som(d => d.startsWith(m.maand)),
    totaal: a.maanden.reduce((s,x) => s + (x.uren || 0), 0),
    alles: som(d => metUren.some(x => d.startsWith(x.maand))),
    perMaand: k => som(d => d.startsWith(k)) };
}
const voortgang = (deel, geheel) => h('div', {class:'bar'}, h('b', {style:'width:' + Math.min(100, geheel ? deel / geheel * 100 : 0) + '%'}));

function tegels(){
  const u = urenStand(), out = [];
  if (u) {
    const wie = Object.keys(u.mensen).length > 1 ? Object.entries(u.mensen).map(([w,x]) => w + ' ' + num(x)).join(' · ') : null;
    // Bij één maand met uren is er geen totaaltegel; dan staat het tarief op de maandtegel.
    const tarief = u.a.toonTarief && u.a.uurtarief
      ? (u.extra ? 'Afgesproken: ' + num(u.totaal) + ' uur × ' + eur(u.a.uurtarief) + ' = ' + eur(u.totaal * u.a.uurtarief) + ', plus ' + eur(u.extra) + ' extra = ' + eur(u.totaal * u.a.uurtarief + u.extra) + ' ex btw'
        : u.alles ? num(u.alles) + ' uur × ' + eur(u.a.uurtarief) + ' = ' + eur(u.alles * u.a.uurtarief) + ' ex btw' : eur(u.a.uurtarief) + ' per uur, ex btw')
      : null;
    out.push(h('section', {class:'card tile fade'},
      h('p', {class:'label'}, 'Uren in ' + MAANDEN[+u.m.maand.slice(5,7) - 1]),
      h('p', {class:'num'}, num(u.gewerkt), h('small', null, 'van ' + num(u.m.uren) + ' uur')),
      voortgang(u.gewerkt, u.m.uren),
      h('p', {class:'note'}, wie || (u.aantal === 1 && tarief ? tarief : u.gewerkt ? u.m.titel : 'Nog geen uren geboekt'))));
    if (u.aantal > 1) out.push(h('section', {class:'card tile fade'},
      h('p', {class:'label'}, u.a.naam || 'Totaal'),
      h('p', {class:'num'}, num(u.alles), h('small', null, 'van ' + num(u.totaal) + ' uur')),
      voortgang(u.alles, u.totaal),
      h('p', {class:'note'}, tarief || u.aantal + ' maanden')));
  }
  out.push(h('section', {class:'card tile fade'},
    h('p', {class:'label'}, 'Open actiepunten'),
    h('p', {class:'num'}, openPunten('klant').length, h('small', null, 'bij jullie')),
    h('p', {class:'note'}, openPunten('ons').length + ' bij ons')));
  return h('div', {class:'tiles'}, out);
}

// Waar de gewerkte uren van deze maand in zitten, per taak. Telt op tot hetzelfde getal als de urentegel.
function urenVerdeling(){
  const u = urenStand();
  if (!u || !u.gewerkt) return null;
  const rijen = D.planning.filter(p => !p._concept && p.facturabel && p.maand === u.m.maand)
    .map(p => ({titel: p.titel, uren: p.facturabel, status: p.status || 'gepland', tekst: p.statusTekst, id: p.id}));
  D.logboek.filter(e => !e._concept && e.uren && e.datum.startsWith(u.m.maand))
    .forEach(e => rijen.push({titel: e.titel, uren: e.uren, status: 'klaar'}));
  rijen.sort((x, y) => y.uren - x.uren);
  return h('section', {class:'card fade', style:'margin-bottom:14px'},
    kaartKop('Hier zitten de ' + num(u.gewerkt) + ' uur van ' + MAANDEN[+u.m.maand.slice(5,7) - 1] + ' in', meer('Planning', 'planning')),
    h('ul', {class:'plan'}, rijen.map(r => h('li', null,
      h('span', {class:'plan-titel'}, r.titel),
      h('span', {class:'plan-acts'}, h('span', {class:'plan-uren'}, num(r.uren) + ' uur'),
        r.id ? knop('Bekijk taak', 'btn klein', () => ga('taak', r.id)) : null, chip(r.status, r.tekst)))),
      h('li', null, h('b', {class:'plan-titel'}, 'Totaal gewerkt'), h('b', {class:'plan-acts'}, num(u.gewerkt) + ' van ' + num(u.m.uren) + ' uur'))));
}

function detail(x){
  const kids = [];
  (x.alineas || []).forEach(t => kids.push(h('p', null, t)));
  (x.blokken || []).forEach(b => {
    if (b.kop) kids.push(h('h4', null, b.kop));
    (b.alineas || []).forEach(t => kids.push(h('p', null, t)));
    if (b.tabel) kids.push(h('div', {class:'tablewrap'}, h('table', null,
      h('thead', null, h('tr', null, b.tabel.koppen.map(k => h('th', null, k)))),
      h('tbody', null, b.tabel.rijen.map(r => h('tr', null, r.map(c => h('td', null, c))))))));
    if (b.punten) kids.push(h('ul', null, b.punten.map(p => h('li', null, p))));
  });
  return h('details', null,
    h('summary', null, h('span', {class:'btn'}, x.knop || 'Lees meer')),
    h('div', {class:'detail'}, kids));
}
// Uren per taak, alleen voor de beheerder: gewerkt en facturabel.
const urenGetal = el => { const v = el.value.trim().replace(',', '.'); return v === '' ? null : Math.max(0, Math.min(1000, +v)) || 0; };
const urenInvoer = (waarde, label) => { const el = h('input', {class:'invoer uren-in', type:'text', inputmode:'decimal', 'aria-label':label, placeholder:'0'}); el.value = waarde == null ? '' : num(+waarde); return el; };
async function bewaarUren(t, gewerkt, facturabel){
  if (gewerkt == null && facturabel == null) await db.weg('uren', 'item_id=eq.' + t.id);
  else await db.zet('uren', {item_id: t.id, klant_id: K.id, gewerkt, facturabel}, 'item_id');
  if ((t.facturabel ?? null) !== facturabel) await zetTaak(t, {facturabel});
}
const urenTekst = u => !u || (u.gewerkt == null && u.facturabel == null) ? '' :
  [u.gewerkt != null ? num(+u.gewerkt) + ' uur gewerkt' : null, u.facturabel != null ? num(+u.facturabel) + ' uur facturabel' : null].filter(Boolean).join(' · ');
// Afvinken vraagt eerst de uren; terugzetten op gepland laat de uren staan.
function afvinkFormulier(i, li){
  const u = U[i.id] || {};
  const gew = urenInvoer(u.gewerkt, 'Uur gewerkt'), fac = urenInvoer(u.facturabel, 'Uur facturabel');
  const form = h('div', {class:'afvink intern'},
    h('div', {class:'uren-rij'}, h('label', null, 'Uur gewerkt', gew), h('label', null, 'Uur facturabel', fac)),
    knop('✓ Vink af', 'btn hoofd btn-breed', () => doe(async () => { await bewaarUren(i, urenGetal(gew), urenGetal(fac)); await zetTaakStatus(i, 'klaar'); })),
    knop('Annuleer', 'tekstknop', () => form.remove()));
  form.addEventListener('keydown', e => { if (e.key === 'Enter') form.querySelector('.btn.hoofd').click(); if (e.key === 'Escape') form.remove(); });
  return form;
}
// Beheer vinkt een taak in de planning af (klaar) of zet hem terug op gepland; de klant ziet alleen het groene vinkje.
const taakVink = (i, li) => {
  const klaar = i.status === 'klaar';
  const b = knop('', 'box plan-box', () => {
    if (klaar) return doe(() => zetTaakStatus(i, 'gepland'));
    const open = li.querySelector('.afvink');
    if (open) return open.remove();
    const f = afvinkFormulier(i, li); li.append(f); f.querySelector('input').focus();
  });
  b.setAttribute('aria-label', klaar ? 'Zet terug op gepland: ' + i.titel : 'Vink af: ' + i.titel);
  b.title = klaar ? 'Zet terug op gepland' : 'Vink af';
  return b;
};
const planRij = i => {
  const li = h('li', {class:'is-' + (i.status || 'gepland')});
  const uren = beheer() ? urenTekst(U[i.id]) : '';
  li.append(
  h('span', {class:'plan-titel'}, beheer() ? taakVink(i, li) : i.status === 'klaar' ? h('span', {class:'vink', 'aria-hidden':'true'}, '✓') : null, i.titel,
    uren ? h('span', {class:'plan-intern'}, uren) : null),
  h('span', {class:'plan-acts'},
    merk(i),
    i.taak && i.taak.prijs ? h('span', {class:'plan-uren'}, 'Extra ' + eur(i.taak.prijs)) :
    i.taak && !i.taak.uren && i.taak.inbegrepen ? h('span', {class:'plan-uren inbegrepen'}, 'Inbegrepen') : h('span', {class:'plan-uren'}, i.facturabel ? num(i.facturabel) + ' uur gewerkt' : i.taak && i.taak.uren ? num(i.taak.uren) + ' uur gepland' : ''),
    knop('Bekijk taak', 'btn klein', () => ga('taak', i.id)),
    chip(i.status || 'gepland', i.statusTekst)));
  // Subtaken als tweede regel onder de taak, zodat titel en knoppen op één lijn blijven.
  if (subKlaar(i.taak) && i.status !== 'klaar') li.append(h('ul', {class:'plan-subs'}, i.taak.subtaken.map((x, n) =>
    h('li', {class:'is-' + (x.status || 'gepland')}, subMerk(i, x, n), h('span', null, x.titel)))));
  return li;
};

function figuur(b){
  if (!b || !b.src) return null;
  const img = h('img', {class:'beeld', src:b.src, alt:b.bijschrift || '', loading:'lazy'});
  img.addEventListener('click', () => {
    const groot = h('div', {class:'groot'}, h('img', {src:b.src, alt:''}));
    groot.addEventListener('click', () => groot.remove());
    document.body.append(groot);
  });
  return h('figure', {class:'fig'}, img, b.bijschrift ? h('figcaption', null, b.bijschrift) : null);
}
const linkKnoppen = (x, pdf) => {
  const a = link(x.link), p = pdf ? link(x.pdf) : null, d = link(x.download);
  if (!a && !p && !d) return null;
  return h('div', {class:'acts'},
    a ? h('a', {class:'btn', href:a, target:'_blank', rel:'noopener'}, x.linkTekst || 'Bekijk') : null,
    p ? h('a', {class:'btn', href:p, target:'_blank', rel:'noopener'}, 'PDF') : null,
    d ? h('a', {class:'btn', href:d, target:'_blank', rel:'noopener'}, x.downloadTekst || 'Download') : null);
};

// Een actiepunt kan een bericht meekrijgen dat de klant kopieert en doorstuurt (veld `kopieer`).
const kopieerBlok = (tekst, label) => {
  const k = knop(label || 'Kopieer het bericht', 'btn klein', async () => {
    try { await navigator.clipboard.writeText(tekst); }
    catch (e) {
      const ta = h('textarea', {style:'position:fixed; top:0; left:0; opacity:0'});
      ta.value = tekst; document.body.append(ta); ta.select();
      try { document.execCommand('copy'); } catch (e2) { /* niets */ }
      ta.remove();
    }
    const terug = k.textContent; k.textContent = 'Gekopieerd';
    setTimeout(() => { k.textContent = terug; }, 2000);
  });
  return h('div', {class:'kopieer'},
    h('div', {class:'acts'}, k),
    h('details', null, h('summary', null, h('span', {class:'btn klein'}, 'Bekijk het bericht')),
      h('pre', {class:'bericht'}, tekst)));
};
// `vast` = alleen tonen (voorbeeld bij een concept), niet af te vinken.
const todo = (lijst, vast) => h('ul', {class:'todo'}, lijst.map(p => {
  const klaar = p.status === 'klaar';
  const mag = !vast && !p._concept && (beheer() || p.wie === 'klant');
  const box = mag
    ? knop('', 'box', () => doe(() => db.rpc('actiepunt_zetten', {p_item:p.id, p_klaar:!klaar})))
    : h('span', {class:'box'});
  if (mag) { box.setAttribute('aria-label', klaar ? 'Zet terug op open: ' + p.titel : 'Vink af: ' + p.titel); box.title = klaar ? 'Zet terug op open' : 'Vink af'; }
  return h('li', {class:klaar ? 'done' : null}, box,
    h('span', {class:'todo-inhoud'}, h('b', null, p.titel), p.tekst ? h('span', {class:'uitleg'}, p.tekst) : null,
      p.kopieer ? kopieerBlok(p.kopieer, p.kopieerKnop) : null,
      !vast && beheer() ? h('span', {class:'todo-acts'}, merk(p), ' ',
        knop('Verwijder', 'tekstknop', () => confirm('Dit actiepunt verwijderen?') && doe(() => db.weg('items', 'id=eq.' + p.id)))) : null));
}));

const opRij = (o, vast) => {
  const n = R.filter(x => x.item_id === o.id).length;
  return h('div', {class:'row'},
    h('div', {class:'row-head'}, h('p', {class:'row-title'}, o.titel), h('span', {class:'plan-acts'}, vast ? null : merk(o), chip(o.status, o.statusTekst))),
    o.tekst ? h('p', {class:'row-text'}, o.tekst) : null,
    o.datum ? h('p', {class:'row-meta'}, (o.status === 'klaar' ? 'Opgeleverd op ' : 'Gestart op ') + kort(o.datum)) : null,
    linkKnoppen(o, true),
    o.details ? detail(o.details) : null,
    vast || o._concept ? null : h('details', null,
      h('summary', null, h('span', {class:'btn klein'}, n ? 'Reacties (' + n + ')' : 'Reageer')),
      reactieBlok(o.id)),
    !vast && beheer() ? h('div', {class:'acts'}, knop('Verwijder', 'tekstknop', () => confirm('Deze oplevering verwijderen?') && doe(() => db.weg('items', 'id=eq.' + o.id)))) : null);
};
// Logboek als tijdlijn: soort 'mijlpaal' (groen vinkje), 'obstakel' (oranje), anders gewone stap
const tijdlijn = (lijst, vol, vast) => h('ol', {class:'tl' + (vol ? ' vol' : '')}, lijst.map(e => h('li', {class:e.soort || null},
  h('span', {class:'dot', 'aria-hidden':'true'}),
  h('div', {class:'tl-kop'}, h('b', {class:'tl-titel'}, e.titel, e.wie && e.wie !== 'Jasper' ? ' (' + e.wie + ')' : ''),
    h('span', {class:'plan-acts'}, vast ? null : merk(e), e.uren ? h('span', {class:'uren'}, num(e.uren) + ' uur') : null)),
  h('p', {class:'tl-meta'}, (e.soort === 'obstakel' ? 'Mogelijk obstakel · ' : e.soort === 'mijlpaal' ? 'Mijlpaal · ' : '') + cap(dag(e.datum))),
  e.tekst ? h('p', {class:'wat'}, e.tekst) : null,
  vol ? figuur(e.beeld) : null,
  vol && (e.waarom || e.anders) ? h('details', {class:'tl-meer', open: vast ? true : null}, h('summary', null, 'Waarom dit belangrijk is'),
    h('dl', {class:'duiding'},
      e.waarom ? h('div', null, h('dt', null, 'Waarom dit belangrijk is'), h('dd', null, e.waarom)) : null,
      e.anders ? h('div', {class:'risico'}, h('dt', null, e.soort === 'obstakel' ? 'Wat dit kan betekenen' : 'Als we dit niet doen'), h('dd', null, e.anders)) : null)) : null,
  vol && !vast && beheer() ? h('div', {class:'acts'}, knop('Verwijder', 'tekstknop', () => confirm('Deze logboekregel verwijderen?') && doe(() => db.weg('items', 'id=eq.' + e.id)))) : null)));

// ---------- Reacties ----------
function reactieBlok(itemId){
  const lijst = R.filter(x => (x.item_id || null) === (itemId || null));
  const veld = h('textarea', {class:'invoer', rows:'2', placeholder:'Schrijf een reactie', 'aria-label':'Je reactie', maxlength:'4000'});
  const plaats = knop('Plaats reactie', 'btn klein', () => {
    const tekst = veld.value.trim();
    if (!tekst) { veld.focus(); return; }
    plaats.disabled = true;
    doe(() => db.nieuw('reacties', {klant_id: K.id, item_id: itemId || null, tekst})).then(() => { plaats.disabled = false; });
  });
  return h('div', {class:'reacties'},
    lijst.map(x => h('div', {class:'reactie' + (x.van_ons ? ' ons' : '')},
      h('p', {class:'reactie-kop'}, h('b', null, x.naam || 'Onbekend'), moment(x.gemaakt_op),
        x.user_id === IK.id || IK.beheerder
          ? knop('Verwijder', 'tekstknop', () => confirm('Deze reactie verwijderen?') && doe(() => db.weg('reacties', 'id=eq.' + x.id))) : null),
      h('p', {class:'reactie-tekst'}, x.tekst))),
    veld, h('div', {class:'acts'}, plaats));
}

// ---------- Beheer: toevoegen, status, notitie ----------
const veld = (label, el, hulp) => h('label', null, label, el, hulp ? h('span', {class:'hulp'}, hulp) : null);
const volgende = soort => RIJEN.filter(r => r.soort === soort).reduce((m, r) => Math.max(m, r.volgorde), -1) + 1;

function taakFormulier(){
  const nu = VANDAAG.slice(0,7);
  const d = new Date(+nu.slice(0,4), +nu.slice(5,7), 1);
  const maanden = [...new Set([...((D.afspraak && D.afspraak.maanden) || []).map(m => m.maand), ...D.planning.map(p => p.maand), nu, iso(d).slice(0,7)])].sort();
  const titel = h('input', {class:'invoer', type:'text', maxlength:'120', required:true});
  const maand = h('select', {class:'invoer'}, maanden.map(m => h('option', {value:m, selected: m === nu ? true : null}, cap(maandNaam(m)))));
  const notitie = h('textarea', {class:'invoer', rows:'3', maxlength:'4000'});
  const live = h('input', {type:'checkbox'});
  const form = h('form', {class:'form'},
    veld('Taak', titel),
    veld('Maand', maand),
    veld('Notitie voor ons', notitie, 'De klant ziet dit niet. Schrijf hier wat er moet gebeuren; het verhaal en de scope komen er later bij.'),
    h('label', {class:'vinkje'}, live, 'Meteen zichtbaar voor de klant'),
    h('div', {class:'acts'}, h('button', {class:'btn hoofd', type:'submit'}, 'Zet in de planning')));
  form.addEventListener('submit', ev => {
    ev.preventDefault();
    const t = titel.value.trim(), n = notitie.value.trim();
    if (!t) { titel.focus(); return; }
    doe(async () => {
      const [nieuw] = await db.nieuw('items', {klant_id: K.id, soort: 'planning', volgorde: volgende('planning'), live: live.checked, bron: 'portaal',
        data: {maand: maand.value, titel: t, status: 'gepland'}});
      if (n) await db.nieuw('notities', {item_id: nieuw.id, klant_id: K.id, tekst: n});
    });
  });
  return h('section', {class:'card intern fade'},
    h('details', null, h('summary', null, h('span', {class:'btn'}, 'Taak toevoegen')), form));
}
function actiepuntFormulier(){
  const wie = h('select', {class:'invoer'}, h('option', {value:'klant'}, 'Voor de klant'), h('option', {value:'jasper'}, 'Voor ons'));
  const titel = h('input', {class:'invoer', type:'text', maxlength:'60', required:true});
  const tekst = h('textarea', {class:'invoer', rows:'3', maxlength:'2000', required:true});
  const live = h('input', {type:'checkbox', checked:true});
  const form = h('form', {class:'form'},
    veld('Voor wie', wie),
    veld('Titel', titel, 'Twee tot vier woorden.'),
    veld('Uitleg', tekst),
    h('label', {class:'vinkje'}, live, 'Meteen zichtbaar voor de klant'),
    h('div', {class:'acts'}, h('button', {class:'btn hoofd', type:'submit'}, 'Voeg toe')));
  form.addEventListener('submit', ev => {
    ev.preventDefault();
    const t = titel.value.trim(), u = tekst.value.trim();
    if (!t) { titel.focus(); return; }
    if (!u) { tekst.focus(); return; }
    doe(() => db.nieuw('items', {klant_id: K.id, soort: 'actiepunt', volgorde: volgende('actiepunt'), live: live.checked, bron: 'portaal',
      data: {wie: wie.value, status: 'open', sinds: VANDAAG, titel: t, tekst: u}}));
  });
  return h('section', {class:'card intern fade', style:'margin-bottom:14px'},
    h('details', null, h('summary', null, h('span', {class:'btn'}, 'Actiepunt toevoegen')), form));
}
// Velden van een taak bijwerken (null = weghalen). Staat er een voorgestelde versie klaar, dan gaan de velden daarin mee.
async function zetTaak(t, velden){
  const pas = d => {
    const x = Object.assign({}, d, velden);
    Object.keys(velden).forEach(k => { if (velden[k] == null) delete x[k]; });
    if ('status' in velden) delete x.statusTekst;
    return x;
  };
  await db.wijzig('items', 'id=eq.' + t.id, {data: pas(rij(t.id).data)});
  if (W[t.id]) await db.wijzig('wijzigingen', 'item_id=eq.' + t.id, {data: pas(W[t.id].data)});
}
const zetTaakStatus = (t, st) => zetTaak(t, {status: st});
// Een subtaak afvinken of terugzetten. Staat de taak zelf nog op gepland, dan gaat hij op bezig.
async function zetSubtaak(t, n, st){
  const pas = d => {
    const k = structuredClone(d.taak || {}), s = (k.subtaken || [])[n];
    if (!s) return d;
    s.status = st; delete s.statusTekst;
    const x = Object.assign({}, d, {taak: k});
    if (st === 'klaar' && (x.status || 'gepland') === 'gepland') { x.status = 'bezig'; delete x.statusTekst; }
    return x;
  };
  await db.wijzig('items', 'id=eq.' + t.id, {data: pas(rij(t.id).data)});
  if (W[t.id]) await db.wijzig('wijzigingen', 'item_id=eq.' + t.id, {data: pas(W[t.id].data)});
}
// Het rondje voor een subtaak: voor ons een knop die afvinkt, voor de klant alleen een teken.
function subMerk(t, x, n){
  const st = x.status || 'gepland', klaar = st === 'klaar';
  if (!beheer()) return h('span', {class:'subtaak-merk', 'aria-hidden':'true'}, klaar ? '✓' : '');
  const b = knop(klaar ? '✓' : '', 'subtaak-merk knopmerk', ev => { ev.preventDefault(); ev.stopPropagation(); doe(() => zetSubtaak(t, n, klaar ? 'gepland' : 'klaar')); });
  b.setAttribute('aria-label', (klaar ? 'Zet terug op gepland: ' : 'Vink af: ') + x.titel);
  b.title = klaar ? 'Zet terug op gepland' : 'Vink af';
  return b;
}
function beheerKaart(t){
  const r = rij(t.id);
  const status = h('select', {class:'invoer', 'aria-label':'Status'}, Object.entries(STATUS).map(([k, v]) => h('option', {value:k, selected: (t.status || 'gepland') === k ? true : null}, v)));
  const notitie = h('textarea', {class:'invoer', rows:'3', maxlength:'4000'});
  notitie.value = N[t.id] || '';
  const u = U[t.id] || {};
  const gew = urenInvoer(u.gewerkt, 'Uur gewerkt'), fac = urenInvoer(u.facturabel, 'Uur facturabel');
  return h('section', {class:'card intern fade', style:'margin-top:14px'},
    kaartKop('Beheer', h('span', {class:'row-meta'}, 'Alleen zichtbaar voor ons')),
    h('div', {class:'form'},
      veld('Status', status),
      h('div', {class:'uren-rij'}, veld('Uur gewerkt', gew), veld('Uur facturabel', fac)),
      t.status === 'klaar'
        ? knop('Zet terug op gepland', 'btn btn-breed', () => doe(() => zetTaakStatus(t, 'gepland')))
        : knop('✓ Vink af', 'btn hoofd btn-breed', () => doe(async () => { await bewaarUren(t, urenGetal(gew), urenGetal(fac)); await zetTaakStatus(t, 'klaar'); })),
      veld('Notitie voor ons', notitie, 'De klant ziet dit niet. Wat hier staat, lezen we bij het begin van het werk.'),
      h('div', {class:'acts'},
        knop('Opslaan', 'btn hoofd', () => doe(async () => {
          await bewaarUren(t, urenGetal(gew), urenGetal(fac));
          if ((t.status || 'gepland') !== status.value) await zetTaakStatus(t, status.value);
          const n = notitie.value.trim();
          if (n !== (N[t.id] || '')) await (n ? db.zet('notities', {item_id: t.id, klant_id: K.id, tekst: n}, 'item_id') : db.weg('notities', 'item_id=eq.' + t.id));
        })),
        t._concept ? knop('Keur goed', 'btn', () => doe(() => db.rpc('goedkeuren', {p_item: t.id}))) : null),
      knop('Verwijder taak', 'tekstknop verwijder', () => confirm('Deze taak verwijderen? Reacties en notitie gaan mee weg.') &&
        doe(() => db.weg('items', 'id=eq.' + t.id)).then(() => ga('planning')))));
}

// Subtaken: een taak in stukken, elk uit te klappen. De chip per stuk laat zien waar we staan.
const subKlaar = k => { const l = (k && k.subtaken) || []; return l.length ? l.filter(x => x.status === 'klaar').length + ' van ' + l.length + ' klaar' : ''; };
function subtaken(t, log){
  const lijst = (t.taak || {}).subtaken || [];
  if (!lijst.length) return null;
  return h('section', {class:'card fade', style:'margin-bottom:14px'},
    kaartKop('Wat we doen', h('span', {class:'row-meta'}, subKlaar(t.taak))),
    h('div', {class:'subtaken'}, lijst.map((x, n) => {
      const st = x.status || 'gepland', gedaan = log.filter(e => e.subtaak === x.titel);
      const leeg = !x.tekst && !(x.punten || []).length && !gedaan.length;
      return h('details', {class:'subtaak is-' + st},
        h('summary', null,
          subMerk(t, x, n),
          h('span', {class:'subtaak-titel'}, x.titel),
          chip(st, x.statusTekst)),
        h('div', {class:'subtaak-in'},
          x.tekst ? h('p', {class:'row-text'}, x.tekst) : null,
          (x.punten || []).length ? h('ul', {class:'scope'}, x.punten.map(q => h('li', null, q))) : null,
          gedaan.length ? [h('p', {class:'subtaak-kop'}, 'Gedaan'), h('ul', {class:'subtaak-log'}, gedaan.map(e => h('li', null, h('b', null, kort(e.datum)), e.tekst || e.titel)))] : null,
          leeg ? h('p', {class:'row-meta'}, 'Staat gepland.') : null));
    })));
}

// Trechter: het campagneplan als driehoek. Bovenaan de breedste groep (wie nog moet kennismaken),
// onderaan de smalste (wie klaar is om te starten). Klik op een laag en de advertenties klappen open.
const trechterBeelden = k => ((k && k.funnel && k.funnel.lagen) || []).flatMap(l => (l.advertenties || []).map(a => a.beeld));
function trechter(k){
  const f = k.funnel, lagen = (f && f.lagen) || [];
  if (!lagen.length) return null;
  const n = lagen.length, w = y => 1 - 0.7 * y, rand = y => ((1 - w(y)) / 2 * 100).toFixed(2);
  const vakken = lagen.map((l, i) => h('details', {class:'tr-laag', id:'tr-' + i},
    h('summary', null,
      h('span', {class:'tr-stip' + (i / Math.max(1, n - 1) >= 0.5 ? ' licht' : ''), style:'--tr:' + i / Math.max(1, n - 1)}, String(i + 1)),
      h('span', {class:'tr-naam'}, l.fase),
      h('span', {class:'row-meta'}, (l.advertenties || []).length === 1 ? '1 advertentie' : (l.advertenties || []).length + ' advertenties')),
    h('div', {class:'tr-in'},
      l.wie ? h('p', {class:'row-text'}, l.wie) : null,
      (l.advertenties || []).map(a => h('div', {class:'tr-ad'},
        h('p', {class:'tr-ad-kop'}, a.soort ? h('span', {class:'tr-soort'}, a.soort) : null, h('b', null, a.titel)),
        a.tekst ? h('p', {class:'row-text'}, a.tekst) : null,
        (a.punten || []).length ? h('ul', {class:'scope'}, a.punten.map(q => h('li', null, q))) : null,
        figuur(a.beeld))))));
  const driehoek = h('div', {class:'tr-vorm', role:'list'}, lagen.map((l, i) => {
    const a = rand(i / n), b = rand((i + 1) / n);
    const vak = h('button', {type:'button', class:'tr-vak' + (i / Math.max(1, n - 1) >= 0.5 ? ' licht' : ''), role:'listitem', style:'--tr:' + i / Math.max(1, n - 1) + ';padding-inline:' + (+b + 2) + '%;clip-path:polygon(' + a + '% 0,' + (100 - a) + '% 0,' + (100 - b) + '% 100%,' + b + '% 100%)'},
      h('b', null, l.fase), l.kort ? h('span', null, l.kort) : null);
    vak.addEventListener('click', () => { const d = document.getElementById('tr-' + i); if (d) { d.open = true; d.scrollIntoView({behavior:'smooth', block:'center'}); } });
    return vak;
  }));
  return h('section', {class:'card fade', style:'margin-bottom:14px'},
    h('h2', null, f.kop || 'Zo loopt de campagne'),
    f.intro ? h('p', {class:'row-text'}, f.intro) : null,
    h('div', {class:'tr'}, driehoek, h('div', {class:'tr-lagen'}, vakken)));
}

// Opgeleverde video's, direct af te spelen op de taakpagina.
function videoKaart(k){
  const lijst = (k.videos || []).filter(v => v.src);
  if (!lijst.length) return null;
  return h('section', {class:'card fade', style:'margin-bottom:14px'},
    h('h2', null, lijst.length === 1 ? 'Bekijk de video' : "Bekijk de video's"),
    h('div', {class:'videos'}, lijst.map(v => h('figure', {class:'fig'},
      h('video', {class:'video', src:v.src, poster:v.poster && v.poster.src || null, controls:'', playsinline:'', preload:'metadata', 'aria-label':v.titel}),
      h('figcaption', null, v.titel)))));
}

function taakPagina(t){
  const k = t.taak || {}, a = D.afspraak;
  const terug = knop('← Terug naar planning', 'meer', () => (history.state && history.state.binnen) ? history.back() : ga('planning'));
  const rechts = [
    k.resultaat ? h('section', {class:'card fade'}, h('h2', null, 'Wat jullie krijgen'), h('p', {class:'row-text'}, k.resultaat), k.verhaal ? null : linkKnoppen(k)) : null,
    (k.nietInScope || []).length ? h('section', {class:'card fade'}, h('h2', null, 'Hoort er niet bij'),
      h('ul', {class:'scope min'}, k.nietInScope.map(s => h('li', null, s)))) : null,
    k.prijs ? h('section', {class:'card fade'}, h('h2', null, 'Extra verkocht'),
      h('p', {class:'row-text'}, eur(k.prijs) + ' ex btw')) :
    t.facturabel ? h('section', {class:'card fade'}, h('h2', null, 'Uren'),
      h('p', {class:'row-text'}, num(t.facturabel) + ' uur gewerkt' + (a && a.toonTarief && a.uurtarief ? ', ' + eur(t.facturabel * a.uurtarief) + ' ex btw' : '')),
      k.uren ? h('p', {class:'row-meta'}, num(k.uren) + ' uur afgesproken') : null) :
    k.uren ? h('section', {class:'card fade'}, h('h2', null, 'Uren'),
      h('p', {class:'row-text'}, num(k.uren) + ' uur afgesproken' + (a && a.toonTarief && a.uurtarief ? ', ' + eur(k.uren * a.uurtarief) + ' ex btw' : ''))) :
    k.inbegrepen ? h('section', {class:'card fade'}, h('h2', null, 'Uren'),
      h('p', {class:'row-text'}, h('span', {class:'inbegrepen'}, 'Inbegrepen'), '. Dit werk doen we erbij, het telt niet mee in de afgesproken uren en kost jullie niets extra.')) : null
  ].filter(Boolean);
  const scope = (k.scope || []).length ? h('section', {class:'card fade'}, h('h2', null, 'Wat we doen'),
    h('ul', {class:'scope'}, k.scope.map(s => h('li', null, s)))) : null;
  const log = logNieuwsteEerst().filter(e => e.taak === t.titel);
  const subs = subtaken(t, log);
  return [
    h('div', {class:'taak-balk fade'}, terug, h('span', {class:'plan-acts'}, merk(t), chip(t.status || 'gepland', t.statusTekst))),
    k.verhaal ? h('section', {class:'card fade', style:'margin-bottom:14px'}, h('h2', null, 'Waar het om gaat'), h('p', {class:'verhaal'}, k.verhaal), linkKnoppen(k))
              : h('section', {class:'card fade', style:'margin-bottom:14px'}, h('p', {class:'empty', style:'margin:0'}, 'De uitwerking van deze taak volgt.')),
    videoKaart(k),
    trechter(k),
    subs ? [subs, rechts.length ? h('div', {class: rechts.length > 1 ? 'cols' : 'stack', style:'margin-bottom:14px'}, rechts) : null]
    : scope && rechts.length ? h('div', {class:'cols'}, scope, h('div', {class:'stack'}, rechts))
      : scope || rechts.length ? h('div', {class:'stack', style:'margin-bottom:14px'}, scope, rechts) : null,
    log.length ? h('section', {class:'card fade', style:'margin-bottom:14px'}, h('h2', null, 'Logboek van deze taak'), tijdlijn(log, true)) : null,
    k.beeld && k.beeld.src ? h('section', {class:'card fade', style:'margin-bottom:14px'}, h('h2', null, k.beeld.kop || 'Beginstand'), figuur(k.beeld)) : null,
    (k.beelden || []).filter(b => b.src).map(b => h('section', {class:'card fade', style:'margin-bottom:14px'}, h('h2', null, b.kop || 'Tussenstand'), figuur(b))),
    t._concept ? null : h('section', {class:'card fade'}, h('h2', null, 'Reacties'),
      h('p', {class:'row-text'}, 'Een vraag of opmerking over deze taak? Iedereen van ' + D.klant + ' en wij lezen mee.'), reactieBlok(t.id)),
    beheer() ? beheerKaart(t) : null
  ];
}

// Hoe een concept eruitziet voor de klant, zonder knoppen.
function voorbeeld(soort, d){
  if (soort === 'logboek') return tijdlijn([d], true, true);
  if (soort === 'actiepunt') return [h('p', {class:'row-meta'}, d.wie === 'klant' ? 'Voor de klant' : 'Voor ons'), todo([d], true)];
  if (soort === 'oplevering') return opRij(d, true);
  const k = d.taak || {};
  return [
    h('div', {class:'month'}, h('b', null, d.titel), h('span', null, cap(maandNaam(d.maand)) + ' · ' + STATUS[d.status || 'gepland'] + (k.uren ? ' · ' + num(k.uren) + ' uur' : ''))),
    N[d.id] ? h('p', {class:'row-meta'}, 'Notitie voor ons: ' + N[d.id]) : null,
    k.verhaal ? h('p', {class:'row-text'}, k.verhaal) : h('p', {class:'empty'}, 'Nog zonder verhaal en scope.'),
    (k.subtaken || []).length ? [h('h3', null, 'Wat we doen'), h('ul', {class:'scope'}, k.subtaken.map(x => h('li', null, x.titel + ' (' + STATUS[x.status || 'gepland'].toLowerCase() + ')')))]
    : (k.scope || []).length ? [h('h3', null, 'Wat we doen'), h('ul', {class:'scope'}, k.scope.map(s => h('li', null, s)))] : null,
    k.resultaat ? [h('h3', null, 'Wat jullie krijgen'), h('p', {class:'row-text'}, k.resultaat)] : null,
    (k.nietInScope || []).length ? [h('h3', null, 'Hoort er niet bij'), h('ul', {class:'scope min'}, k.nietInScope.map(s => h('li', null, s)))] : null,
    figuur(k.beeld), (k.beelden || []).map(figuur)
  ];
}

// ---------- Pagina's ----------
const PAGINA = {
  overzicht(){
    const bezig = D.planning.filter(p => p.status === 'bezig');
    const laatst = logNieuwsteEerst().slice(0, 5);
    const nieuw = beheer() ? R.filter(x => !x.van_ons).slice(-5).reverse() : [];
    const waar = x => { const i = x.item_id && [...D.planning, ...D.opleveringen].find(y => y.id === x.item_id); return i ? i.titel : 'Algemeen'; };
    const n = aantalConcepten();
    return [
      beheer() && n ? h('section', {class:'card intern fade', style:'margin-bottom:14px'},
        kaartKop(n === 1 ? 'Er staat 1 concept klaar' : 'Er staan ' + n + ' concepten klaar', meer('Bekijk en keur goed', 'concepten')),
        h('p', {class:'row-text'}, 'De klant ziet dit pas als je het hebt goedgekeurd.')) : null,
      tegels(),
      urenVerdeling(),
      h('section', {class:'card fade', style:'margin-bottom:14px'}, kaartKop('Nu bezig', meer('Planning', 'planning')),
        bezig.length ? h('ul', {class:'plan'}, bezig.map(planRij)) : h('p', {class:'empty'}, 'Er loopt nu niets.')),
      h('section', {class:'card fade', style:'margin-bottom:14px'}, kaartKop('Laatst gedaan', meer('Hele logboek', 'logboek')),
        laatst.length ? tijdlijn(laatst) : h('p', {class:'empty'}, 'Nog geen werk gelogd.')),
      nieuw.length ? h('section', {class:'card intern fade', style:'margin-bottom:14px'}, kaartKop('Laatste reacties van de klant'),
        h('div', {class:'reacties'}, nieuw.map(x => h('div', {class:'reactie'},
          h('p', {class:'reactie-kop'}, h('b', null, x.naam || 'Onbekend'), moment(x.gemaakt_op) + ' · ' + waar(x)),
          h('p', {class:'reactie-tekst'}, x.tekst))))) : null,
      h('section', {class:'card fade'}, h('h2', null, 'Vraag of opmerking'),
        h('p', {class:'row-text'}, 'Iets aan te vullen of wil je iets anders zien? Schrijf het hier. Iedereen van ' + D.klant + ' en wij lezen mee.'),
        reactieBlok(null))
    ];
  },
  opleveringen(){
    const lijst = D.opleveringen;
    if (!lijst.length) return h('section', {class:'card fade'}, h('p', {class:'empty'}, 'Nog niets opgeleverd.'));
    const mnd = o => (o.datum || '').slice(0, 7);
    const maanden = [...new Set(lijst.map(mnd))].sort().reverse();
    return h('div', {class:'stack'}, maanden.map(m => {
      const items = lijst.filter(o => mnd(o) === m);
      const kanalen = [...new Set(items.map(o => o.kanaal || 'Overig'))];
      return h('section', {class:'card fade'},
        h('div', {class:'month'}, h('b', null, m ? cap(maandNaam(m)) : 'Zonder datum'), h('span', null, items.length + (items.length === 1 ? ' oplevering' : ' opleveringen'))),
        kanalen.map(k => {
          const groep = items.filter(o => (o.kanaal || 'Overig') === k);
          return h('div', {class:'map'},
            h('p', {class:'map-kop'}, icoon('map'), h('span', null, k), h('span', {class:'map-n'}, groep.length)),
            groep.map(o => opRij(o)));
        }));
    }));
  },
  planning(){
    const u = urenStand();
    const maanden = (D.afspraak && D.afspraak.maanden) || [];
    const items = D.planning;
    const keys = [...new Set([...maanden.map(m => m.maand), ...items.map(i => i.maand)])].sort();
    const doc = D.afspraak && D.afspraak.document;
    const docKaart = doc && doc.src ? h('section', {class:'card fade'}, kaartKop(doc.titel || D.afspraak.naam || 'Onze afspraak'),
      doc.tekst ? h('p', {class:'row-text'}, doc.tekst) : null,
      h('div', {class:'acts'},
        h('a', {class:'btn', href:doc.src, target:'_blank', rel:'noopener'}, doc.knop || 'Bekijk het voorstel'),
        h('a', {class:'btn', href:doc.src + '&download=' + encodeURIComponent(veilig(doc.bestand)), rel:'noopener'}, 'Download de PDF'))) : null;
    return h('div', {class:'stack'},
      beheer() ? taakFormulier() : null,
      docKaart,
      keys.length ? keys.map(k => {
        const m = maanden.find(x => x.maand === k);
        const rijen = items.filter(i => i.maand === k);
        const gewerkt = u ? u.perMaand(k) : 0;
        return h('section', {class:'card fade'},
          h('div', {class:'month'}, h('b', null, cap(maandNaam(k)) + (m && m.titel ? ' · ' + m.titel : '')),
            m && m.uren != null ? h('span', null, num(gewerkt) + ' van ' + num(m.uren) + ' uur' + (u && u.extraMaand(k) ? ' · ' + eur(u.extraMaand(k)) + ' extra' : '')) : null,
            m && m.gefactureerd ? chip('klaar', 'Gefactureerd') : null),
          m && m.uren != null ? voortgang(gewerkt, m.uren) : null,
          rijen.length ? h('ul', {class:'plan'}, rijen.map(planRij))
                       : h('p', {class:'empty'}, m && m.gefactureerd ? 'Deze maand is afgerond en gefactureerd.' : 'De onderdelen vullen we in zodra de maand dichterbij komt.'));
      }) : h('section', {class:'card fade'}, h('p', {class:'empty'}, 'Nog geen planning.')));
  },
  actiepunten(){
    const lijst = D.actiepunten;
    const form = beheer() ? actiepuntFormulier() : null;
    if (!lijst.length) return [form, h('section', {class:'card fade'}, h('p', {class:'empty'}, 'Geen open punten.'))];
    // Heeft minstens één punt een kanaal, dan staan de punten per kanaal in een map, zoals de opleveringen.
    const perKanaal = lijst.some(p => p.kanaal);
    const kanaalVan = p => p.kanaal || 'Algemeen';
    const groep = (titel, f) => {
      const alle = lijst.filter(f);
      if (!alle.length) return null;
      const openEerst = x => [...x].sort((a,b) => (a.status === 'klaar') - (b.status === 'klaar'));
      if (!perKanaal) return h('section', {class:'card fade'}, h('h3', null, titel), todo(openEerst(alle)));
      const kanalen = [...new Set(alle.map(kanaalVan))];
      return h('section', {class:'card fade'}, h('h3', null, titel),
        kanalen.map(k => {
          const sub = openEerst(alle.filter(p => kanaalVan(p) === k));
          const open = sub.filter(p => p.status !== 'klaar').length;
          return h('div', {class:'map'},
            h('p', {class:'map-kop'}, icoon('map'), h('span', null, k), h('span', {class:'map-n'}, open ? open + ' open' : 'klaar')),
            todo(sub));
        }));
    };
    return [form, h('div', {class:'cols'}, groep('Voor jullie', p => p.wie === 'klant'), groep('Voor ons', p => p.wie !== 'klant'))];
  },
  logboek(){
    const lijst = logNieuwsteEerst();
    return h('section', {class:'card fade'},
      lijst.length ? tijdlijn(lijst, true) : h('p', {class:'empty'}, 'Nog geen werk gelogd.'));
  },
  concepten(){
    const alle = RIJEN.filter(r => !r.live || W[r.id]);
    if (!alle.length) return h('section', {class:'card fade'}, h('p', {class:'empty', style:'margin:0'}, 'Er staat niets klaar. Alles wat hier stond is goedgekeurd of weggegooid.'));
    const alles = async () => { for (const r of alle) await db.rpc('goedkeuren', {p_item: r.id}); };
    return h('div', {class:'stack'},
      h('section', {class:'card fade'},
        h('p', {class:'row-text', style:'margin:0'}, 'Dit ziet de klant nog niet. Keur goed wat klopt en gooi weg wat er niet in hoort.'),
        h('div', {class:'acts'}, knop('Keur alles goed (' + alle.length + ')', 'btn hoofd', () => confirm('Alle ' + alle.length + ' concepten zichtbaar maken voor de klant?') && doe(alles)))),
      alle.map(r => {
        const d = r.live ? V[r.id] : D[LIJST[r.soort]].find(x => x.id === r.id);
        return h('section', {class:'card intern fade'},
          kaartKop(SOORTNAAM[r.soort] + (r.live ? ', wijziging' : ', nieuw'),
            h('span', {class:'row-meta'}, r.bron === 'sync' ? 'Klaargezet vanuit het werk' : 'Toegevoegd in het portaal')),
          voorbeeld(r.soort, d),
          h('div', {class:'kaart-acts'},
            knop('Keur goed', 'btn hoofd', () => doe(() => db.rpc('goedkeuren', {p_item: r.id}))),
            knop(r.live ? 'Gooi de wijziging weg' : 'Gooi weg', 'btn', () => confirm(r.live ? 'De wijziging weggooien? De versie die de klant nu ziet blijft staan.' : 'Dit concept weggooien?') &&
              doe(() => r.live ? db.weg('wijzigingen', 'item_id=eq.' + r.id) : db.weg('items', 'id=eq.' + r.id)))));
      }));
  }
};

// ---------- Menu, balk en navigatie ----------
function menu(actief){
  const oud = document.getElementById('zijmenu');
  if (oud) oud.remove();
  const n = beheer() ? aantalConcepten() : 0;
  const nav = h('nav', {class:'menu', id:'zijmenu', 'aria-label':'Menu'},
    h('div', {class:'menu-merk'},
      h('img', {class:'woord', src:KOEKOEK, alt:'Koekoek Creative'}),
      h('img', {class:'beeld', src:KOEKOEK_BEELD, alt:''})),
    PAGINAS.filter(p => p[0] !== 'concepten' || beheer()).map(([sleutel, label, kortLabel]) => {
      const b = knop([icoon(sleutel),
        h('span', {class:'menu-label', 'data-kort':kortLabel}, h('span', null, label)),
        sleutel === 'actiepunten' ? h('span', {class:'menu-teller', 'aria-label':'open bij jullie'}, openPunten('klant').length || '') : null,
        sleutel === 'concepten' ? h('span', {class:'menu-teller', 'aria-label':'wacht op goedkeuring'}, n || '') : null],
        'menu-item' + (sleutel === actief ? ' actief' : ''), () => ga(sleutel));
      if (sleutel === actief) b.setAttribute('aria-current', 'page');
      return b;
    }),
    h('span', {class:'menu-ruimte'}),
    BIJGEWERKT ? h('span', {class:'menu-voet'}, 'Bijgewerkt op ' + kort(BIJGEWERKT) + ' ' + BIJGEWERKT.slice(0,4)) : null,
    h('a', {class:'menu-item mail', href:'mailto:' + MAIL}, icoon('mail'),
      h('span', {class:'menu-label', 'data-kort':'Mail'}, h('span', null, 'Mail ons'))));
  document.body.insertBefore(nav, document.body.firstChild);
  document.body.classList.add('met-menu');
}
function balk(){
  let wissel = null;
  if (KLANTEN.length > 1) {
    wissel = h('select', {class:'wissel', 'aria-label':'Kies een klant'}, KLANTEN.map(k => h('option', {value:k.id, selected: k.id === K.id ? true : null}, k.naam)));
    wissel.addEventListener('change', () => kiesKlant(wissel.value));
  }
  return h('div', {class:'balk'}, wissel,
    h('span', {class:'balk-rechts'},
      IK.beheerder ? knop(ALS_KLANT ? 'Terug naar beheer' : 'Bekijk als klant', 'tekstknop' + (ALS_KLANT ? ' aan' : ''), () => { ALS_KLANT = !ALS_KLANT; bouw(); bestanden().then(() => teken()); }) : null,
      h('span', {class:'adres'}, IK.email),
      knop('Wachtwoord', 'tekstknop', () => kiesWachtwoord(false)),
      knop('Uitloggen', 'tekstknop', uitloggen)));
}

function huidige(){
  const q = new URLSearchParams(location.search), p = q.get('p');
  if (p === 'taak') {
    const t = D.planning.find(x => x.id === q.get('t'));
    return t ? {p:'taak', menu:'planning', taak:t} : {p:'planning', menu:'planning'};
  }
  if (p === 'concepten') return beheer() ? {p, menu:p} : {p:'overzicht', menu:'overzicht'};
  return PAGINA[p] ? {p, menu:p} : {p:'overzicht', menu:'overzicht'};
}
function adres(pagina, t){
  const q = new URLSearchParams();
  if (KLANTEN.length > 1) q.set('k', K.slug);
  if (pagina !== 'overzicht') q.set('p', pagina);
  if (t) q.set('t', t);
  const s = q.toString();
  return location.pathname + (s ? '?' + s : '');
}
function ga(pagina, t){
  history.pushState({binnen:true}, '', adres(pagina, t));
  teken();
  window.scrollTo(0, 0);
}
function teken(stil){
  const nu = huidige(), p = nu.p;
  const titel = p === 'taak' ? nu.taak.titel : PAGINAS.find(x => x[0] === p)[1];
  document.title = (p === 'overzicht' ? '' : titel + ' · ') + D.klant + ' · Klantportaal';
  menu(nu.menu);
  const app = document.getElementById('app');
  app.classList.toggle('stil', !!stil);
  app.replaceChildren(
    balk(),
    h('header', {class:'kop fade'},
      h('div', null,
        h('p', {class:'kicker'}, p === 'overzicht' ? 'Klantportaal' : p === 'taak' ? 'Taak in ' + maandNaam(nu.taak.maand) : D.klant),
        h('h1', null, p === 'overzicht' ? D.klant : titel),
        p === 'overzicht' && D.intro ? h('p', {class:'sub'}, D.intro) : null),
      D.logo && /^data:image\//.test(D.logo) ? h('img', {class:'klantlogo', src:D.logo, alt:D.klant}) : null),
    ...[].concat(p === 'taak' ? taakPagina(nu.taak) : PAGINA[p]()).flat(Infinity).filter(x => x != null && x !== false));
  if (!stil) [...app.querySelectorAll('.fade')].forEach((el,i) => el.style.animationDelay = (i * 50) + 'ms');
}

// ---------- Handelingen ----------
function meld(tekst){
  document.querySelectorAll('.melding').forEach(el => el.remove());
  const el = h('div', {class:'melding', role:'alert'}, tekst);
  document.body.append(el);
  setTimeout(() => el.remove(), 6000);
}
// Eén ingang voor alles wat iets wijzigt: uitvoeren, opnieuw laden, pagina bijwerken.
async function doe(werk){
  try {
    await werk();
    const y = window.scrollY;
    await laad();
    teken(true);
    window.scrollTo(0, y);
  } catch (e) {
    if (e.uit) inlog('Je sessie is verlopen. Log opnieuw in.');
    else meld(e.message || 'Er ging iets mis.');
  }
}
async function kiesKlant(id){
  K = KLANTEN.find(k => k.id === id) || K;
  try { localStorage.setItem('portaal-klant', K.slug); } catch (e) { /* niets */ }
  history.pushState({binnen:true}, '', adres('overzicht'));
  try { await laad(); teken(); window.scrollTo(0, 0); }
  catch (e) { if (e.uit) inlog('Je sessie is verlopen. Log opnieuw in.'); else meld(e.message); }
}
async function uitloggen(){
  try { await ruw('/auth/v1/logout?scope=local', {method:'POST'}, SESSIE && SESSIE.access_token); } catch (e) { /* lokaal uitloggen volstaat */ }
  bewaarSessie(null);
  inlog();
}

// ---------- Schermen buiten het portaal ----------
function scherm(...kids){
  const oud = document.getElementById('zijmenu');
  if (oud) oud.remove();
  document.body.classList.remove('met-menu');
  document.title = 'Klantportaal · Koekoek Creative';
  document.getElementById('app').replaceChildren(
    h('div', {class:'lock'}, h('img', {class:'lock-logo', src:KOEKOEK, alt:'Koekoek Creative'}), h('section', {class:'card fade'}, kids)));
}
function inlog(melding){
  IK = null; D = null;
  const email = h('input', {class:'invoer', type:'email', name:'email', autocomplete:'username', required:true});
  const ww = h('input', {class:'invoer', type:'password', name:'password', autocomplete:'current-password', required:true});
  const err = h('p', {class:'err', role:'alert'}, melding || '');
  const knopIn = h('button', {class:'btn hoofd', type:'submit'}, 'Log in');
  const form = h('form', {class:'form'}, veld('E-mailadres', email), veld('Wachtwoord', ww), knopIn);
  form.addEventListener('submit', async ev => {
    ev.preventDefault();
    knopIn.disabled = true; err.textContent = '';
    try {
      zetSessie(await ruw('/auth/v1/token?grant_type=password', {method:'POST', body:{email: email.value.trim(), password: ww.value}}));
      await binnen();
    } catch (e) {
      knopIn.disabled = false;
      err.textContent = e.netwerk ? e.message : e.status === 429 ? 'Te veel pogingen. Probeer het over een paar minuten opnieuw.' : 'Dit e-mailadres of wachtwoord klopt niet.';
    }
  });
  scherm(h('p', {class:'kicker'}, 'Klantportaal'), h('h1', null, 'Log in'),
    h('p', {class:'sub'}, 'Met het e-mailadres en wachtwoord dat je van ons hebt gekregen.'),
    form, err,
    h('p', {class:'note'}, 'Wachtwoord kwijt? Mail ', h('a', {href:'mailto:' + MAIL}, MAIL), ' en je krijgt een nieuw.'));
  email.focus();
}
// verplicht = ingelogd met een tijdelijk wachtwoord: de database laat nog niets zien.
function kiesWachtwoord(verplicht){
  const een = h('input', {class:'invoer', type:'password', autocomplete:'new-password', minlength:'10', required:true});
  const twee = h('input', {class:'invoer', type:'password', autocomplete:'new-password', minlength:'10', required:true});
  const err = h('p', {class:'err', role:'alert'}, '');
  const bewaar = h('button', {class:'btn hoofd', type:'submit'}, 'Bewaar wachtwoord');
  const form = h('form', {class:'form'}, veld('Nieuw wachtwoord', een, 'Minstens 10 tekens.'), veld('Nog een keer', twee), bewaar);
  form.addEventListener('submit', async ev => {
    ev.preventDefault();
    if (een.value.length < 10) { err.textContent = 'Kies een wachtwoord van minstens 10 tekens.'; return; }
    if (een.value !== twee.value) { err.textContent = 'De twee wachtwoorden zijn niet gelijk.'; return; }
    bewaar.disabled = true; err.textContent = '';
    try {
      await api('/auth/v1/user', {method:'PUT', body:{password: een.value}});
      await binnen();
    } catch (e) {
      bewaar.disabled = false;
      if (e.uit) return inlog('Je sessie is verlopen. Log opnieuw in.');
      err.textContent = e.code === 'same_password' ? 'Kies een ander wachtwoord dan het huidige.'
        : e.code === 'weak_password' ? 'Dit wachtwoord is te zwak. Kies een langer wachtwoord.' : e.message;
    }
  });
  scherm(h('p', {class:'kicker'}, 'Klantportaal'), h('h1', null, verplicht ? 'Kies je eigen wachtwoord' : 'Wachtwoord wijzigen'),
    h('p', {class:'sub'}, verplicht ? 'Je bent ingelogd met een tijdelijk wachtwoord. Kies er nu zelf een, daarna opent het portaal.' : 'Kies een nieuw wachtwoord voor ' + IK.email + '.'),
    form, err,
    h('p', {class:'note'}, verplicht ? knop('Uitloggen', 'tekstknop', uitloggen) : knop('Terug naar het portaal', 'tekstknop', () => teken())));
  een.focus();
}
function bericht(kop, tekst){
  scherm(h('p', {class:'kicker'}, 'Klantportaal'), h('h1', null, kop), h('p', {class:'sub'}, tekst),
    h('div', {class:'acts'}, knop('Probeer opnieuw', 'btn', () => location.reload()), knop('Uitloggen', 'btn', uitloggen)));
}

// ---------- Start ----------
async function binnen(){
  const ik = await db.rpc('ik');
  IK = { id: SESSIE.user.id, email: SESSIE.user.email, beheerder: !!ik.beheerder, naam: ik.naam || '' };
  if (ik.tijdelijk) return kiesWachtwoord(true);
  KLANTEN = await db.lees('klanten', 'select=*&order=naam');
  if (!KLANTEN.length) return bericht(IK.beheerder ? 'Nog geen klanten' : 'Je account is nog niet gekoppeld',
    IK.beheerder ? 'Er staat nog geen klant in het portaal.' : 'Mail ' + MAIL + ', dan koppelen we je account aan het portaal van je bedrijf.');
  let slug = new URLSearchParams(location.search).get('k');
  if (!slug) { try { slug = localStorage.getItem('portaal-klant'); } catch (e) { /* niets */ } }
  K = KLANTEN.find(k => k.slug === slug) || KLANTEN[0];
  ALS_KLANT = false;
  await laad();
  teken();
}
async function start(){
  SESSIE = leesSessie();
  if (!SESSIE || !SESSIE.refresh_token) return inlog();
  try { await binnen(); }
  catch (e) {
    if (e.uit) inlog('Je sessie is verlopen. Log opnieuw in.');
    else bericht('Het portaal laadt niet', e.message || 'Er ging iets mis.');
  }
}
window.addEventListener('popstate', async () => {
  if (!D) return;
  const slug = new URLSearchParams(location.search).get('k');
  try {
    if (slug && slug !== K.slug && KLANTEN.some(k => k.slug === slug)) { K = KLANTEN.find(k => k.slug === slug); await laad(); }
    teken();
  } catch (e) { if (e.uit) inlog('Je sessie is verlopen. Log opnieuw in.'); }
});
// Terug op het tabblad na een tijd weg: haal de laatste stand op (de bestandslinks verlopen ook).
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState !== 'visible' || !D || Date.now() - GELADEN < 10 * 60 * 1000) return;
  if (document.querySelector('.lock') || document.activeElement && /^(TEXTAREA|INPUT|SELECT)$/.test(document.activeElement.tagName)) return;
  doe(async () => {});
});
// In een ander tabblad uitgelogd: hier ook weg.
window.addEventListener('storage', e => { if (e.key === OPSLAG && !e.newValue && D) inlog(); });
start();

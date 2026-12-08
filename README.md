# Tempelporten

Sortera föremål, tecken och platser till hinduismens tempel, buddhismens stupa eller båda.
Religionskunskap åk 4–6, Lgr22 **RE.4-6.1.4** och **RE.4-6.1.5**.

- Live: https://tempelporten.shipholm.dev/
- Katalog: https://tempelporten.skolappar.org/
- Källa: https://github.com/magnusfroste/tempelporten

## Innehåll
3 nivåer × 5 föremål. Nivå 1 två hus (diya, dharmahjul, ko, stupa, bodhiträd). Nivå 2 två hus
(Holi, bönflaggor, Ganges, meditationskudde, puja-bricka). Nivå 3 tre hus (lotus, mandala, radband,
rökelse, tempelklocka — allt finns i båda traditionerna).

## Filer
- `public/index.html`, `styles.css`, `app.js` — appen. Allt ritas i kod på en canvas.
- `public/data.js` — all text appen säger, inklusive frågor och förklaringar.
- `public/ljud/` — 55 förinspelade mp3 (röst: omni) + `lines.js` + `rosten.js`. Ingen talsyntes.
- `mp3.py` — genererar röstfilerna (`SHIPHOLM_API_KEY=… python3 mp3.py`).
- `gor_ikon.py` — ikoner (trappstegstorn på indigo).
- `verify.cjs` — handskrivet facit + röst- och filkontroll. `node verify.cjs`.

## Regler
Ingen inloggning, inga länkar ut, ingen reklam, inga uppgifter om barn. Fungerar med ljudet av
(frågan står också skriven). Allt ryms på skärmen, tryckytor ≥ 44 px.

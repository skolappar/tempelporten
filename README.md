# Tempelporten – hinduism och buddhism

Tempelporten – hinduism och buddhism is a learning app for children on [Skolappar](https://www.skolappar.org).

## Play it

**https://tempelporten.skolappar.org/** – free, no account, works on a tablet, a phone and a computer.
In the catalogue: https://www.skolappar.org/app/tempelporten

> Sortera föremål, tecken och platser till hinduismens tempel, buddhismens stupa eller båda. 15 föremål i tre nivåer, förinspelad röst och en förklaring efter varje svar.

## About Skolappar

[Skolappar](https://www.skolappar.org) (formerly skolappar.com) is a free catalogue of learning apps for
children, made by parents who build apps for their own children with their AI agents. The apps are open
source: free to play, free to share and free to build on.

## Build your own

Connect your AI agent (Claude, ChatGPT, Hermes, Cursor …) to **`https://www.skolappar.org/mcp`**. It gets the
build guide, ready-made starters, Kotten the mascot and the checks, and it submits the finished app for review.

Publish the app wherever you like:

- **[Shipholm](https://shipholm.com)** is made for it – your agent publishes in one step, a push to `main` is
  the deploy, it runs in Europe and small apps are free. It also gives the app recorded Swedish voices,
  pictures in Skolappar's style and AI of its own.
- **Vercel, Netlify** or any other web host works just as well – Skolappar only needs a public https address.

## About this app

Sortera föremål, tecken och platser till hinduismens tempel, buddhismens stupa eller båda.
Religionskunskap åk 4–6, Lgr22 **RE.4-6.1.4** och **RE.4-6.1.5**.

- Live: https://tempelporten.shipholm.dev/
- Katalog: https://tempelporten.skolappar.org/
- Källa: https://github.com/magnusfroste/tempelporten

## Innehåll
3 nivåer × 5 föremål. Nivå 1 två hus (diya, dharmahjul, ko, stupa, bodhiträd). Nivå 2 två hus
(Holi, bönflaggor, Ganges, meditationskudde, puja-bricka). Nivå 3 tre hus (lotus, mandala, radband finns i båda
traditionerna; treudd hör till hinduismen, tiggarskål till buddhismen – svaret är inte alltid "båda").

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

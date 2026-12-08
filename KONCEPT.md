# Tempelporten — koncept

**Mål (en sak):** barnet ska kunna avgöra om ett föremål, tecken eller en plats hör till
hinduismen, buddhismen eller båda.

**Målgrupp:** religionskunskap åk 4–6 (10–12 år). Lgr22: RE.4-6.1.4 (huvuddragen i hinduismen och
buddhismen) och RE.4-6.1.5 (likheter och skillnader mellan religionerna). Inga andra appar i
katalogen täcker RE.4-6.1.4 eller RE.4-6.1.5.

**Kärnmekanik (touch först):** ett föremål ligger i en korg längst ned. Tre hus står högst upp i
scenen — hinduismens tempel med trappstegstorn, buddhismens stupa och (nivå 3) en port för *båda*.
Barnet trycker på det hus där föremålet hör hemma. Träff: föremålet flyger in i huset, huset lyser,
förklaringen sägs och skrivs. Fel: en ledtråd, sedan pulsar rätt hus och förklaringen kommer.
Föremålet stannar kvar i korgen tills det är placerat, så ett fel kostar ingenting.

**Session:** 3 nivåer × 5 föremål = 15, ungefär 4–6 minuter.

**Belöning barnet kan berätta om:** stjärnor per nivå (max 15) och en avslutande rad om att det nu
kan känna igen föremål i båda religionerna — plus kunskaperna: Diwali-lampan, dharmahjulet,
bodhiträdet, Holi, bönflaggorna, och att lotus, mandala, radband, rökelse och tempelklocka finns i båda.

**Varför iPad:** allt ritas i kod på en canvas som räknar om sig efter skärmen, tryckytorna är
hela hushalvan (≥ 44 px även på 390 px bredd), allt ryms utan scroll, ljudet är förinspelade mp3
(omni) så det fungerar i ett tyst klassrum, och ljudknappen stänger av allt.

## Testplan (mätbara krav)
1. Spelbart med bara fingrar: hela sessionen (15 föremål) går att spela med `Input.dispatchTouchEvent`.
2. Allt ryms: `scrollHeight - innerHeight == 0` och `scrollWidth - innerWidth == 0` vid
   1024×768, 768×1024, 390×844, 1440×900 — både på startskärmen och i spelet.
3. Tryckytor ≥ 44 px i alla storlekar (även nivå 3 med tre hus på 390 px).
4. Svensk text i barnets nivå, återkoppling i text *och* tal, ny chans utan straff.
5. Ingen inloggning, inga länkar ut, ingen reklam, inga barnuppgifter.
6. Sakligt korrekt: varje föremål har en förklaring som går att kontrollera (Diwali, dharmahjul,
   Bodh Gaya, Holi, bönflaggor, puja, stupa, zafu, lotus, mandala, mala, rökelse, tempelklocka).
7. `verify.cjs`: 0 fel — handskrivet facit, alla 15 meningar har mp3, ingen talsyntes i koden.

## Validering
Egen hård granskning mot de tre frågorna: (a) ett barn spelar fem minuter eftersom varje tryck ger
svar direkt och föremålet rör sig; (b) kravet är verkligt och förhört — RE.4-6.1.4/1.5; (c) teknisk
risk låg: en canvas, inga beroenden, inga externa filer förutom kodsnutten. `delegate_task` fanns
inte i den här körningens verktyg, så granskningen gjordes i stället som en egen genomgång och
dokumenteras här.

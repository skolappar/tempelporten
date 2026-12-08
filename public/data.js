/* Tempelporten – data och ALL text appen säger, inklusive ihopsatta meningar.
   mp3.py läser filen med node och plockar ut exakt samma strängar som appen
   talar, så varje mening får en mp3-fil. Lgr22 RE.4-6.1.4 och RE.4-6.1.5. */
(function () {
  var G = (typeof window !== 'undefined') ? window : globalThis;

  var nivaer = [
    {
      namn: 'Två hus',
      zoner: ['hinduism', 'buddhism'],
      intro: 'Nivå 1. Två hus. Ett hinduiskt tempel och ett buddhistiskt tempel. Föremålet ligger i korgen. Tryck på det hus där det hör hemma.',
      fel1: 'Inte riktigt. Titta på föremålet en gång till och tänk på vilket hus det hör till.',
      uppgifter: [
        { bild: 'diya', ratt: 'hinduism',
          q: 'En liten oljelampa av lera, som tänds vid ljusfesten Diwali. Var hör den hemma?',
          bra: 'Rätt! Diya-lampan tänds vid Diwali, hinduernas ljusfest. Hela huset och gatan fylls av små ljus som firar att ljuset vinner över mörkret.',
          fel2: 'Diya-lampan hör till hinduismen. Den tänds vid ljusfesten Diwali.' },
        { bild: 'dharmahjul', ratt: 'buddhism',
          q: 'Ett hjul med åtta ekrar, som står på många buddhistiska tempel. Var hör det hemma?',
          bra: 'Rätt! Dharmahjulet har åtta ekrar, en för varje steg på den åttafaldiga vägen. Det är buddhismens tecken och står ofta på tempel och kloster.',
          fel2: 'Dharmahjulet hör till buddhismen. De åtta ekrarna är den åttafaldiga vägen.' },
        { bild: 'ko', ratt: 'hinduism',
          q: 'En ko som går fritt på gatan och ingen jagar bort den. Var hör kon hemma?',
          bra: 'Rätt! Inom hinduismen anses kon helig. Den får gå fritt och får mat av människor, och mjölk och smör används i tempel och hem.',
          fel2: 'Kon hör till hinduismen, där den anses helig och får gå fritt.' },
        { bild: 'stupa', ratt: 'buddhism',
          q: 'En vit rund byggnad med en spetsig topp, som rymmer heliga lämningar. Var hör den hemma?',
          bra: 'Rätt! En stupa är ett buddhistiskt minnesmärke. Den runda formen rymmer reliker efter Buddha eller kända munkar, och man går runt den medsols.',
          fel2: 'Stupan hör till buddhismen. Man går runt den medsols och den rymmer reliker.' },
        { bild: 'bodhitrad', ratt: 'buddhism',
          q: 'Ett stort träd med hjärtformade blad, som en man satt under tills han vaknade. Var hör trädet hemma?',
          bra: 'Rätt! Bodhiträdet i Bodh Gaya är trädet där Siddhartha Gautama satt i meditation tills han blev upplyst och blev Buddha.',
          fel2: 'Bodhiträdet hör till buddhismen. Där blev Siddhartha Gautama upplyst.' }
      ]
    },
    {
      namn: 'Fler föremål',
      zoner: ['hinduism', 'buddhism'],
      intro: 'Nivå 2. Fler föremål. Nu är föremålen svårare att känna igen. Tryck ändå på det hus där de hör hemma.',
      fel1: 'Inte riktigt. Läs vad föremålet används till och tänk på vilket hus det passar i.',
      uppgifter: [
        { bild: 'holi', ratt: 'hinduism',
          q: 'Färgpulver som kastas på varandra när våren firas. Var hör färgen hemma?',
          bra: 'Rätt! Vid Holi, hinduernas vårfest, kastar man färgat pulver och vatten på varandra. Festen firar våren och att det onda besegras.',
          fel2: 'Färgpulvret hör till hinduismen. Vid Holi firas våren med färg.' },
        { bild: 'bonflaggor', ratt: 'buddhism',
          q: 'En lina med små färgade tygflaggor som hänger över en bergsby. Var hör flaggorna hemma?',
          bra: 'Rätt! Bönflaggorna hänger i Tibet och i Himalaya. Varje färg står för ett element, och vinden antas bära vidare de böner som är tryckta på tyget.',
          fel2: 'Bönflaggorna hör till buddhismen, särskilt i Tibet och Himalaya.' },
        { bild: 'ganga', ratt: 'hinduism',
          q: 'En bred flod där människor tvättar sig och sprider aska från sina döda. Var hör floden hemma?',
          bra: 'Rätt! Ganges är hinduernas heliga flod. Man badar i den för att bli ren, och aska efter döda sänks i vattnet. Floden kallas också Ganga, en gudinna.',
          fel2: 'Ganges hör till hinduismen. Floden är helig och man badar i den för att bli ren.' },
        { bild: 'meditationskudde', ratt: 'buddhism',
          q: 'En rund stoppad kudde som man sitter på med korslagda ben i ett zenkloster. Var hör kudden hemma?',
          bra: 'Rätt! I zenbuddhismen sitter man på en rund kudde, en zafu, med korslagda ben och andas lugnt. Att sitta still och vara uppmärksam är själva övningen.',
          fel2: 'Meditationskudden hör till buddhismen. I zen sitter man på den och andas lugnt.' },
        { bild: 'pujafat', ratt: 'hinduism',
          q: 'En bricka med blommor, frukt och en liten lampa, som ställs fram i hemmet. Var hör brickan hemma?',
          bra: 'Rätt! En puja-bricka används när en hinduisk familj offrar till en gud. Man lägger fram blommor, frukt och sött och tänder en lampa, ofta hemma vid ett litet altare.',
          fel2: 'Puja-brickan hör till hinduismen. Där offrar familjen blommor och frukt hemma.' }
      ]
    },
    {
      namn: 'Båda två',
      zoner: ['hinduism', 'buddhism', 'bada'],
      intro: 'Nivå 3. Båda två. Nu finns tre hus: hinduism, buddhism och det tredje för det som finns i båda. Tryck på det som stämmer.',
      fel1: 'Inte riktigt. Fråga dig om föremålet bara finns i det ena huset, eller i båda.',
      uppgifter: [
        { bild: 'lotus', ratt: 'bada',
          q: 'En lotusblomma som öppnar sig ur gyttja och står på vatten. Var hör den hemma?',
          bra: 'Rätt! Lotusen finns i båda religionerna. Den öppnar sig ur gyttja och blir ren, och därför står den för renhet och uppvaknande – hos hinduer och hos buddhister.',
          fel2: 'Lotusen finns i båda. Den står för renhet, för att den blommar ur gyttja.' },
        { bild: 'mandala', ratt: 'bada',
          q: 'En rund bild av ringar och mönster som hjälper den som ber att samla tankarna. Var hör den hemma?',
          bra: 'Rätt! Mandalan finns i båda. Hinduer ritar den som en bild av världen, och buddhistiska munkar bygger stora mandalas av färgad sand som sedan förstörs.',
          fel2: 'Mandalan finns i båda religionerna. Den hjälper den som ber att samla tankarna.' },
        { bild: 'radband', ratt: 'bada',
          q: 'Ett radband med många pärlor, som man låter glida mellan fingrarna medan man upprepar ord. Var hör det hemma?',
          bra: 'Rätt! Radbandet, malan, används i båda. Man räknar sina upprepningar på pärlorna, oftast hundraåtta stycken, och det finns hos hinduer och buddhister.',
          fel2: 'Radbandet finns i båda. Man räknar sina upprepningar på pärlorna.' },
        { bild: 'rokelse', ratt: 'bada',
          q: 'En pinne som glöder och sprider rök med doft i templet. Var hör den hemma?',
          bra: 'Rätt! Rökelse bränns i båda religionerna. Röken bär bönen uppåt, och doften markerar att platsen är helig – i hinduiska tempel och i buddhistiska salar.',
          fel2: 'Rökelsen finns i båda. Röken bär bönen uppåt.' },
        { bild: 'klocka', ratt: 'bada',
          q: 'En stor malmklocka som ringer när man går in i templet. Var hör klockan hemma?',
          bra: 'Rätt! Tempelklockan finns i båda. Man ringer i den när man kommer in, och tonen markerar att man lämnar vardagen och går in i ett heligt rum.',
          fel2: 'Tempelklockan finns i båda. Man ringer för att markera att man går in i templet.' }
      ]
    }
  ];

  var FRASER = {
    start: 'Tempelporten. Ett föremål ligger i korgen. Tryck på det hus där föremålet hör hemma. Ett fel kostar ingenting.',
    klarniva: 'Nivån är klar! Tryck på pilen för nästa nivå.',
    klar: 'Alla nivåer är klara! Du kan nu känna igen föremål och tecken i hinduismen och buddhismen, och veta vad som finns i båda.',
    hint: 'Titta på det hus som pulserar.'
  };

  var ANTAL = 0;
  nivaer.forEach(function (n) { ANTAL += n.uppgifter.length; });

  G.LF = { nivaer: nivaer, FRASER: FRASER, ANTAL: ANTAL,
    ZONNAMN: { hinduism: 'Hinduism', buddhism: 'Buddhism', bada: 'Båda' } };
})();

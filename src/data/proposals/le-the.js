const leThe = {
  slug: 'le-the',
  password: 'lethe2026',
  meta: {
    title: 'Voorstel Le Thé -- Vonzie Studio',
    client: 'Yvonne',
    company: 'Le Bourget',
    from: 'Giovanni',
    fromCompany: 'vonzie.studio',
    date: 'maart 2026',
  },
  cover: {
    overline: 'voorstel // maart 2026',
    title: 'Le Thé',
    subtitle: 'Website, webshop en B2B platform',
    description:
      'Een volledig custom platform om jullie thee online te presenteren en verkoopbaar te maken. Gebouwd voor consumenten en horecaklanten, met ruimte om mee te groeien.',
  },
  sections: [
    {
      id: 'intro',
      overline: '01 // Introductie',
      title: 'Hey Yvonne',
      content: [
        'Le Thé gaat er komen. Met de samenwerking met Blitz is dit het moment om jullie thee online te presenteren en verkoopbaar te maken. In dit voorstel zet ik uiteen wat we gaan bouwen, hoe het werkt en wat de investering is.',
        'Het plan is simpel: we beginnen met een sterke basis die je direct kunt gebruiken, en bouwen van daaruit verder als het bedrijf groeit.',
      ],
    },
    {
      id: 'brand',
      overline: '02 // Het merk',
      title: 'Wat is Le Thé?',
      content: [
        'Le Thé wordt een eigenstandig merk met een eigen website, geworteld in de kwaliteit en het verhaal van Le Bourget. Via Le Thé kunnen zowel consumenten als horecaondernemers (restaurants, cafés, bistro\'s, hotels) jullie thee ontdekken en bestellen. De samenwerking met Blitz krijgt een prominente plek op de website.',
      ],
    },
    {
      id: 'phase1',
      overline: '03 // Fase 1',
      title: 'Fase 1: lancering',
      subtitle: 'Wat wordt opgeleverd',
      content: [
        'Fase 1 levert alles op wat je nodig hebt om online te gaan en te beginnen met verkopen. Dit is wat erin zit:',
      ],
      groups: [
        {
          heading: 'Marketing en presentatie',
          items: [
            'Homepage met het verhaal van Le Thé en de koppeling met Le Bourget',
            'Pagina over de samenwerking met Blitz (thee + koffie, samen gepresenteerd)',
            'Overzicht van de volledige theecollectie met productpagina\'s per thee',
            'Contactpagina en mogelijkheid om je aan te melden als horecapartner',
            'Ontwerp in lijn met de uitstraling van Le Bourget: warm, Frans, met aandacht voor detail',
          ],
        },
        {
          heading: 'Webshop met B2B-toegang',
          items: [
            'Twee prijsniveaus: consumentenprijzen (openbaar zichtbaar) en B2B-prijzen (alleen zichtbaar na inloggen)',
            'Winkelwagen en bestelflow: klanten kunnen producten toevoegen, bestelling afronden en verzenden',
            'Geen online betaling: bestellingen komen binnen via het systeem, jij factureert zelf buiten het platform',
            'B2B-login: horecaklanten krijgen een uitnodiging om in te loggen. Geen zelfregistratie, jij bepaalt wie toegang krijgt',
            'Bestelbevestigingen per e-mail (naar jou en naar de klant)',
          ],
        },
        {
          heading: 'Voorraadbeheer en admin',
          items: [
            'Admin paneel: producten toevoegen, bewerken en verwijderen (naam, beschrijving, foto, prijzen, voorraad)',
            'Voorraadbeheer: realtime bijhouden van stock per product. Voorraad wordt automatisch aangepast bij een bestelling',
            'Meldingen bij lage voorraad',
            'CSV-import: je levert de productlijst aan in een spreadsheet, ik importeer alles in één keer (~100 producten)',
            'Overzicht van binnengekomen bestellingen',
          ],
        },
      ],
    },
    {
      id: 'investment',
      overline: '04 // Investering',
      title: 'Investering',
      content: [
        'Vaste projectprijs. Geen uurtarief, geen open einde. Voor dit bedrag wordt alles opgeleverd wat hierboven staat.',
      ],
    },
    {
      id: 'phase2',
      overline: '05 // Toekomst',
      title: 'Fase 2: groei',
      content: [
        'Als Le Thé groeit en je meer horecaklanten krijgt, bouwen we het platform stap voor stap uit. Dit is geen verplichting, maar een routekaart van wat er mogelijk is:',
      ],
      roadmap: [
        'Klantspecifieke prijzen per horecaklant of per categorie (bijv. een afgeprijsde lijst voor grote afnemers)',
        'Geautomatiseerde facturatie met PDF-generatie, betalingsstatus en herinneringen',
        'Bestelhistorie en herhalingsbestellingen zodat klanten met één klik hun vaste bestelling herhalen',
        'Klantportaal waar horecaklanten hun eigen facturen, bestellingen en accountgegevens terugvinden',
        'Dashboard en rapportages met omzet, bestelpiek, populaire producten en openstaande facturen',
        'Online betaling (iDEAL via Mollie) voor consumenten of als optie voor B2B',
      ],
      footnote:
        'De investering voor fase 2 hangt af van welke onderdelen je nodig hebt en wanneer. We bespreken dit zodra het zover is.',
    },
    {
      id: 'tech',
      overline: '06 // Techniek',
      title: 'Technische aanpak',
      content: [
        'Het platform wordt volledig custom gebouwd met Next.js (React). Geen Shopify, geen WordPress, geen beperkingen. Dat betekent dat alles precies zo werkt en eruitziet als jij wilt, en dat we in de toekomst moeiteloos kunnen uitbreiden.',
        'Door gebruik te maken van AI-ondersteunde ontwikkeling werk ik aanzienlijk sneller zonder in te leveren op kwaliteit. Dat vertaalt zich direct in lagere kosten voor jou.',
      ],
      infoCard: {
        label: 'Infrastructuur',
        text: 'Het platform draait op moderne, betrouwbare diensten die meegroeien met het bedrijf. Geschatte maandelijkse kosten: <strong>±€25/maand</strong> voor hosting, database en e-mail. Dit is grotendeels gratis op te starten en schaalt automatisch mee wanneer dat nodig is.',
      },
    },
    {
      id: 'planning',
      overline: '07 // Planning',
      title: 'Planning',
      content: [
        'De doorlooptijd voor fase 1 is circa <strong>4 tot 6 weken</strong>, afhankelijk van hoe snel de content beschikbaar is (foto\'s, teksten, productlijst). Tussendoor krijg je regelmatig een preview te zien zodat we op koers blijven.',
      ],
    },
    {
      id: 'requirements',
      overline: '08 // Benodigdheden',
      title: 'Wat heb ik van jou nodig?',
      checklist: [
        'Het Le Thé logo (en eventueel het Le Bourget logo voor de koppeling)',
        'Productfoto\'s van de thee (en eventueel de Blitz-producten)',
        'Productlijst als spreadsheet/CSV: naam, beschrijving, categorie, consumentenprijs, B2B-prijs, voorraad, verpakkingsgrootte',
        'Teksten of input voor het merkverhaal (ik kan hierbij helpen)',
        'Feedback tussendoor (korte calls of berichten zijn prima)',
      ],
    },
    {
      id: 'next',
      overline: '09 // Volgende stappen',
      title: 'Volgende stappen',
      content: [
        'Als dit plan aansluit bij wat je voor ogen hebt, kunnen we snel starten. Ik stel een CSV-template op voor de productlijst, jij vult die aan, en dan begin ik met bouwen.',
        'Heb je vragen of wil je iets anders aanpakken? Laat het weten. Dit voorstel is een startpunt, geen keurslijf.',
      ],
    },
  ],
  pricing: {
    lineItems: [
      { num: '1', label: 'Marketing website: homepage, over ons, theecollectie, Blitz-samenwerking, contact' },
      { num: '2', label: 'Webshop: productcatalogus, winkelwagen en bestelflow' },
      { num: '3', label: 'B2B-login: afgeschermde prijzen en toegang voor horecaklanten' },
      { num: '4', label: 'Admin paneel: producten, voorraad en bestellingen beheren' },
      { num: '5', label: 'CSV-import van ~100 producten + initieel voorraadbeheer' },
      { num: '6', label: 'Ontwerp, testen en livegang' },
    ],
    totalExcl: '€ 2.500',
    btw: '€ 525',
    totalIncl: '€ 3.025',
  },
  payment: {
    terms: [
      { label: 'Bij akkoord en start', amount: '€ 1.250', note: 'excl. BTW (50%)' },
      { label: 'Bij livegang', amount: '€ 1.250', note: 'excl. BTW (50%)' },
    ],
    monthlyNote:
      'Hosting, database en e-mail draaien grotendeels op gratis diensten. Reken op circa <strong>€25/maand</strong>, opschaalbaar wanneer nodig. Geen verborgen kosten.',
  },
  closing: {
    greeting: 'Tot snel,',
    name: 'Giovanni',
    url: 'vonzie.studio',
  },
};

export default leThe;

# Page Copy
**Phase:** 2
**Agent:** copywriter
**Date:** 2026-03-22
**Status:** draft

---

## Voice Calibration

Three test headlines against brand voice before proceeding:

1. "Wij bouwen je restaurant een plek op het internet. Geen template. Een fundament."
2. "De website die je gasten al verwachten maar nog niet gevonden hebben."
3. "Elk restaurant vertelt een verhaal. De meeste websites vertalen het niet."

**Verdict:** Consistent with brand samples. Architectural, specific, warm-not-hot. Proceeding.

---

## Global Copy Audit

### Em Dash Violations
The current codebase uses em dashes in multiple locations. Every instance must be replaced with double hyphens (--), commas, or restructured sentences. Flagged instances are noted per-page below.

### Emoji Usage in UI
The Offers page "Always Included" section uses emojis as icons (phone, lock, lightning, wrench, chart, chat). The brand guidelines ban "overuse of emojis or icons as section markers." Replace with proper SVG icons. The Assessment page also uses emojis for answer options -- acceptable for interactive UI elements, but should be replaced with simple icons for brand consistency.

### Banned Pattern Check (Global)
- No instances of "stunning", "beautiful", "gorgeous" found. Good.
- No "We're passionate about..." found. Good.
- No "In today's digital landscape..." found. Good.
- "Meer Details" on pricing buttons is generic. Flagged for improvement.
- No exclamation marks in headings. Good.

---

## Global Copy

### Navigation Labels
- **Desktop:** Aanbod | Projecten | Insights | Over Ons | [Contact]
- **Mobile overlay:** Aanbod > Small / Performance / Multi-locatie | Projecten | Insights | Over Ons | Contact | Assessment

**Audit:** Strong. Short, clear, Dutch-native. No changes needed.

### Footer

**Current tagline:** "Restaurant websites die werken. Niet decoreren -- presteren."
**Audit:** Strong. On-brand, punchy. Preserve as-is (just fix the em dash in source to double hyphens).

**Footer columns:** Well structured. No changes needed to labels.

**Current copyright:** "2026 Vonzie Studio. Alle rechten voorbehouden."
**Audit:** Acceptable. Keep.

**Current KvK:** "KvK: 12345678"
**Action:** Placeholder. Must be replaced with real KvK number before launch.

**Current phone:** "+31 6 12 34 56 78"
**Action:** Placeholder. Must be replaced with real phone number before launch.

---

## Page: Homepage (/)

### Meta (MISSING -- must add)
- **Title:** Vonzie Studio | Restaurant Websites die Presteren
- **Description:** Wij bouwen websites voor restaurants. Geen templates, geen compromissen. Custom design, snelle laadtijden, en een reserveringssysteem dat werkt. Bekijk ons werk.
- **OG Title:** Vonzie Studio -- Restaurant Websites die Presteren
- **OG Description:** Custom restaurant websites gebouwd met de intentionaliteit van een proeverijmenu. Bekijk hoe wij restaurants online laten groeien.

### Section 1: Hero (Hero.jsx)

**Current H1:** "Jouw restaurant verdient een website die net zo hard werkt als je keuken"
**Audit:** Strong. This is the brand's core positioning statement in one line. Specific, architectural, warm. Preserve.
**Rating:** Strong

**Current body:** "Wij bouwen restaurant websites. Niets anders. Geen templates, geen compromissen -- alleen websites die gasten naar je deur brengen."
**Audit:** Strong. Direct, focused, on-brand. The em dash in source needs fixing to double hyphens.
**Rating:** Strong (fix punctuation only)

**Current CTA Primary:** "Bekijk Ons Aanbod"
**Audit:** Acceptable but generic. Doesn't complete "I want to..." with specificity.
**Proposed:** "Bekijk de Pakketten"
**Rationale:** More specific -- tells the visitor exactly what they'll see. "Aanbod" is abstract; "Pakketten" is concrete.

**Current CTA Secondary:** "Bekijk Ons Werk"
**Audit:** Strong. Clear, action-oriented, exploration path. Preserve.

### Section 2: Proof Strip (not yet implemented in code)

**Copy needed:**
- **Stat line:** "[X] restaurants vertrouwen op Vonzie Studio"
- **Note:** Requires real client logos or restaurant type indicators. Placeholder stat number needs real data.

### Section 3: Value Propositions (Features.jsx)

**Current H2:** "Waarom restaurants voor ons kiezen"
**Audit:** Strong. Direct question framing. Preserve.
**Rating:** Strong

**Current H2 body:** "Niet omdat we de mooiste websites maken. Maar omdat we de websites maken die het hardst werken."
**Audit:** Strong. Subverts the "beautiful website" expectation. On-brand rejection of vanity metrics. Preserve.
**Rating:** Strong

**Feature 1 -- Current title:** "100% Maatwerk"
**Current body:** "Geen templates, geen standaard layouts. Elke website wordt ontworpen vanuit jouw restaurant -- je sfeer, je keuken, je verhaal."
**Audit:** Acceptable. Typo: "ontworpen" should be "ontworpen" (actually correct Dutch past participle). The three-part list at the end is good sensory detail. Fix em dash.
**Rating:** Acceptable

**Feature 2 -- Current title:** "Razendsnel"
**Current body:** "Gemiddelde performance score van 94. Je website laadt sneller dan je gasten hun menu kiezen."
**Audit:** Strong. Leads with the specific number (94), follows with a restaurant-specific comparison. Exactly the right voice -- confident through specificity.
**Rating:** Strong

**Feature 3 -- Current title:** "Gebouwd om Gevonden te Worden"
**Current body:** "SEO is geen afterthought. We bouwen je website zodat gasten je vinden wanneer ze zoeken op 'restaurant [jouw stad]'."
**Audit:** Strong. Translates technical SEO into restaurant language. The "[jouw stad]" placeholder makes it relatable. Preserve.
**Rating:** Strong

### Section 4: Philosophy (Philosophy.jsx)

**Current H2:** "Een restaurantwebsite heeft een taak: stoelen vullen"
**Audit:** Strong. Bold, reductive, memorable. The word "een" (one) focuses the claim. Preserve.
**Rating:** Strong

**Current body (3 paragraphs):**
1. "De meeste restaurant websites zijn een afterthought. Iets dat er 'even bij' moest. Een template die niet vertelt wie je bent of waarom iemand bij jou moet eten."
2. "Wij denken dat dat backwards is. Je website is de eerste indruk voor elke gast die nog niet door je deur is gelopen. Het is het verschil tussen een reservering en een 'ik kijk nog even verder.'"
3. "Daarom bouwen we websites met dezelfde intentionaliteit waarmee een chef een proeverijmenu samenstelt. Elk element verdient zijn plek. Niets is decoratie."
**Audit:** Strong throughout. The chef/tasting-menu metaphor is on-brand (craft-literate). "Backwards" is a deliberate English loan -- works in Dutch tech/creative context. Short punches at the end of P3 create rhythm. Preserve all three paragraphs.
**Rating:** Strong

**Current link text:** "Meer over onze aanpak"
**Audit:** Acceptable but could be more specific.
**Proposed:** "Lees hoe we werken"
**Rationale:** More action-oriented. Tells you what you'll get.

### Section 5: Process (Protocol.jsx)

**Current H2:** "Van kennismaking tot livegang"
**Audit:** Strong. Concrete, bookended -- start and finish are named.
**Rating:** Strong

**Current H2 body:** "Een helder proces, geen verrassingen. Zo werken we samen."
**Audit:** Acceptable. Slightly flat. The second sentence doesn't add information.
**Proposed:** "Een helder proces, geen verrassingen. Vier stappen van eerste gesprek tot een website die draait."
**Rationale:** Adds specificity (four steps) and ends with the outcome, not process.

**Step 1 -- "Kennismaking":** "We leren jouw restaurant kennen -- je ritme, je gasten, je concurrenten. Dit is de mise en place van het hele project."
**Audit:** Strong. "Mise en place" is the perfect craft-literate reference. Three-part sensory list. Preserve. Fix em dash.

**Step 2 -- "Strategie & Ontwerp":** "Op basis van de kennismaking ontwerpen we een website die jouw verhaal vertelt en je doelen dient. Je ziet elke stap."
**Audit:** Acceptable. "Je ziet elke stap" is good (transparency), but the first sentence is slightly generic.
**Proposed:** "We vertalen de kennismaking naar ontwerp. Structuur, sfeer, conversie -- alles op papier voordat er een pixel wordt gebouwd. Je ziet elke stap."
**Rationale:** More architectural language. "Pixel wordt gebouwd" ties design to the build metaphor.

**Step 3 -- "Ontwikkeling":** "We bouwen je website met snelheid en precisie. Elk apparaat, elke browser, elke situatie -- getest en geoptimaliseerd."
**Audit:** Strong. Triple repetition creates rhythm. Technical confidence without jargon.

**Step 4 -- "Lancering & Groei":** "Je website gaat live, maar we stoppen niet. Maandelijks onderhoud, updates en optimalisatie houden je website scherp."
**Audit:** Strong. Sets expectation for ongoing relationship. "Scherp" is a good adjective -- precise, not flowery.

### Section 6: Pricing Preview (Pricing.jsx)

**Current H2:** "Transparante pricing"
**Audit:** Strong. One concept, two words. Directly addresses a common anxiety.
**Rating:** Strong

**Current H2 body:** "Een website. Een maandelijks bedrag. Geen verrassingen na de lancering."
**Audit:** Strong. Triple structure mirrors the three packages. "Geen verrassingen" is the key trust signal.

**Package subtitles:**
- Small: "Sterke basis" -- Strong. Architectural.
- Performance: "Gebouwd om te groeien" -- Strong. Outcome-focused.
- Multi-locatie: "Schaal met gemak" -- Acceptable. Slightly generic.
  - **Proposed:** "Meerdere locaties, een systeem" -- More specific to the actual value.

**CTA buttons -- Current:** "Meer Details" (all three)
**Audit:** Needs Work. Generic. Violates the "never waste a CTA on Learn More" principle.
**Proposed:**
- Small: "Bekijk Small"
- Performance: "Bekijk Performance"
- Multi-locatie: "Bekijk Multi-locatie"
**Rationale:** Package name in the button creates a direct mental connection. Visitor knows exactly where they're going.

**Current comparison link:** "Vergelijk alle pakketten in detail ->"
**Audit:** Strong. Clear utility, low-pressure. Preserve.

### Section 7: CTA Section (CTA.jsx -- not separately read, likely embedded)

**Note:** The homepage uses separate components. The bottom CTA section (if present) should follow the wireframe pattern. Based on the wireframe, a closing CTA section is expected. This may be the CTA component imported in Home.jsx. Copy needed if not yet implemented:

**Proposed H2:** "Laten we bouwen"
**Proposed body:** "Vertel ons over je restaurant. We luisteren eerst, praten daarna over websites."
**Proposed CTA Primary:** "Plan een Gesprek" -> /contact
**Proposed CTA Secondary:** "Doe de Assessment" -> /assessment

---

## Page: Offers Hub (/aanbod)

### Meta (MISSING -- must add)
- **Title:** Aanbod | Restaurant Website Pakketten -- Vonzie Studio
- **Description:** Drie pakketten voor restaurants: Small, Performance en Multi-locatie. Transparante maandprijzen, geen verborgen kosten. Vind het plan dat bij jouw restaurant past.
- **OG Title:** Restaurant Website Pakketten -- Vonzie Studio
- **OG Description:** Van startend restaurant tot restaurantgroep. Bekijk welk pakket past bij jouw ambitie en budget.

### Section 1: Page Header

**Current H1:** "Vind het juiste plan voor jouw restaurant"
**Audit:** Strong. Self-selection framing, direct.
**Rating:** Strong

**Current body:** "Drie pakketten, elk gebouwd rond wat restaurants echt nodig hebben. Geen verborgen kosten, geen langlopende contracten."
**Audit:** Strong. Two trust signals in one sentence. Preserve.
**Rating:** Strong

### Section 2: Package Cards

**Card badges:**
- Small: "Ideaal voor starters" -- Acceptable. Clear audience signal.
- Performance: "Meest gekozen" -- Strong. Social proof in two words.
- Multi-locatie: "Voor restaurantgroepen" -- Strong. Audience signal.

**Card descriptions:**
- Small: "Een sterke basis voor restaurants die net beginnen of hun eerste professionele website nodig hebben."
  **Audit:** Acceptable. "Net beginnen" is slightly limiting -- some established restaurants just never had a good site.
  **Proposed:** "Een sterke basis voor restaurants die klaar zijn voor hun eerste professionele website."

- Performance: "Voor restaurants die klaar zijn om te groeien. Alles van Small, plus de tools om echt gevonden te worden."
  **Audit:** Strong. Growth framing + concrete upgrade path.

- Multi-locatie: "Consistente merkbeleving over meerdere locaties. Centraal beheer, lokale relevantie."
  **Audit:** Strong. Four words at the end that perfectly summarize the value.

**Card CTAs -- Current:** "Meer over Small" / "Meer over Performance" / "Meer over Multi-locatie"
**Audit:** Acceptable. Clear destination. Could be slightly more action-oriented.
**Proposed:** "Ontdek Small" / "Ontdek Performance" / "Ontdek Multi-locatie"
**Rationale:** "Ontdek" is more inviting than "Meer over" -- implies there's something worth finding.

### Section 3: Not Sure?

**Current H2:** "Niet zeker welk plan past?"
**Current body:** "Doe onze korte assessment en ontdek welk pakket het beste bij jouw restaurant past."
**Current CTA:** "Start de Assessment"
**Audit:** Strong across the board. Direct, low-friction, clear outcome. Preserve all.
**Rating:** Strong

### Section 4: Always Included

**Current H2:** "Altijd inbegrepen"
**Current subtitle:** "Ongeacht welk pakket je kiest"
**Audit:** Strong. Simple, reassuring.

**Current items (with emojis):** Responsive design, SSL-certificaat, Snelle hosting, Technisch onderhoud, Uptime monitoring, Persoonlijke support
**Audit:** Content is good. Remove emojis, replace with SVG icons per brand guidelines (emojis are on the banned patterns list).

### Section 5: Bottom CTA

**Current H2:** "Vragen? Laten we praten."
**Audit:** Strong. Warm, low-pressure.

**Current body:** "Geen verkooppraatje, gewoon een eerlijk gesprek over wat jouw restaurant nodig heeft."
**Audit:** Strong. Directly addresses the sales-call anxiety.

**Current CTA:** "Plan een Gesprek"
**Audit:** Strong. Specific action, warm framing.

---

## Page: About (/over-ons)

### Meta (MISSING -- must add)
- **Title:** Over Ons | Vonzie Studio -- Websites voor Restaurants
- **Description:** Waarom alleen restaurants? Omdat focus de kwaliteit bepaalt. Leer ons team en onze aanpak kennen. 50+ websites gebouwd, gemiddelde score 94.
- **OG Title:** Over Vonzie Studio -- Waarom Alleen Restaurants
- **OG Description:** Eén ding, goed. We bouwen restaurant websites met de precisie van een proeverijmenu. Lees ons verhaal.

### Section 1: Hero

**Current H1:** "Wij bouwen websites voor restaurants. Niets anders."
**Audit:** Strong. The period after "restaurants" creates the pause. "Niets anders" is the mic drop. Preserve.
**Rating:** Strong

**Current body:** "Vonzie Studio is het bureau dat begrijpt dat jouw website net zo hard moet werken als je keuken. Geen templates, geen compromissen -- alleen websites die gasten naar je deur brengen."
**Audit:** Needs Work. This is almost identical to the homepage hero body copy. Repetition across pages weakens both.
**Proposed:** "Eén focus, één doel: restaurants de online aanwezigheid geven die hun keuken verdient. Wij zijn het bureau dat restaurant spreekt, niet marketing-jargon."
**Rationale:** Differentiates from homepage. Introduces the "we speak restaurant" positioning. Fix em dash.

### Section 2: Origin Story

**Current H2:** "Waarom restaurants?"
**Audit:** Strong. Simple, direct question. The reader wants to know.

**Current body (3 paragraphs):**
1. "Het begon met frustratie. Te veel goede restaurants met slechte websites. Plekken waar je een onvergetelijke avond beleeft, maar waarvan de website eruitziet alsof hij in 2016 is gebouwd -- en sindsdien niet meer is aangeraakt."
2. "Wij geloven dat een restaurantwebsite meer is dan een digitaal visitekaartje. Het is de eerste indruk voor elke gast die nog niet door je deur is gelopen. Het is het verschil tussen een volle en een lege dinsdagavond."
3. "Daarom doen we alleen dit. Geen webshops, geen corporate sites, geen 'we doen alles.' Een ding, goed. Websites voor restaurants die het verdienen om gevonden te worden."

**Audit:** Strong. P1 opens with emotion (frustration), gives a specific image (2016 template). P2 has the "Tuesday evening" detail that is pure brand voice -- building for the weekday crowd, not the glamour shot. P3 closes with the focus statement. The "Een ding, goed" fragment is excellent rhythm.
**Rating:** Strong (fix em dashes only)

### Section 3: Philosophy / Principles

**Current H2:** "Onze aanpak"
**Audit:** Acceptable. Functional but flat.
**Proposed:** "Drie principes. Elk project."
**Rationale:** More punchy. Fragment structure mirrors the brand voice.

**Current subtitle:** "Drie principes die elk project sturen -- van eerste gesprek tot livegang."
**Audit:** If we use the proposed H2, this becomes redundant. Drop it, or shorten to: "Van eerste gesprek tot livegang."

**Principle 1 -- "Restaurant-first design":** "We beginnen niet met een template. We beginnen met jouw menukaart, je gastenervaring, je verhaal. Elk element op de website verdient zijn plek -- net als elk gerecht op je menu."
**Audit:** Strong. The menu/plate metaphor lands. Fix em dashes.

**Principle 2 -- "Techniek die werkt, niet opvalt":** "Snelle laadtijden, mobielvriendelijk, vindbaar in Google. De technische basis is onzichtbaar voor je gasten, maar maakt het verschil tussen gevonden worden of vergeten worden."
**Audit:** Strong. "Onzichtbaar" is the right word for infrastructure.

**Principle 3 -- "Gebouwd voor de lange termijn":** "Geen website die er over twee jaar gedateerd uitziet. We bouwen met schaalbare technologie en een ontwerp dat meegroeit met je restaurant."
**Audit:** Acceptable. Slightly generic -- "schaalbare technologie" is tech jargon.
**Proposed:** "Geen website die er over twee jaar gedateerd uitziet. We bouwen met technologie die meegroeit, zodat een nieuw seizoensmenu of een tweede locatie nooit een probleem is."
**Rationale:** Translates "scalable technology" into restaurant outcomes.

### Section 4: Stats

**Current H2:** "De cijfers spreken"
**Audit:** Acceptable. Common phrase.
**Proposed:** "In cijfers"
**Rationale:** Shorter, more confident. Lets the numbers do the talking without announcing they will.

**Stats:**
- "50+" / "Websites Gebouwd" -- Verify this is accurate before launch
- "94" / "Gem. Performance Score" -- Strong, specific
- "37%" / "Meer Online Reserveringen" -- Strong, outcome-focused
- "< 24u" / "Responstijd" -- Strong, trust signal

**Audit:** Strong set. Mixes capability (50+, 94) with outcome (37%) and service (< 24u). Preserve.

### Section 5: CTA

**Current H2:** "Klaar om te bouwen?"
**Audit:** Strong. Architectural language. Direct.

**Current body:** "Vertel ons over je restaurant. Wij vertellen je of we de juiste match zijn."
**Audit:** Strong. Reciprocal framing. Low pressure.

**Current CTA Primary:** "Neem Contact Op"
**Audit:** Acceptable but generic.
**Proposed:** "Vertel Over Je Restaurant"
**Rationale:** Mirrors the body copy and feels like a conversation starter, not a form submission.

**Current CTA Secondary:** "Bekijk Ons Werk"
**Audit:** Strong. Preserve.

---

## Page: Contact (/contact)

### Meta (MISSING -- must add)
- **Title:** Contact | Vonzie Studio -- Praat met Ons over Je Restaurant
- **Description:** Vertel ons over je restaurant en we vertellen je of we de juiste match zijn. Reactie binnen een werkdag. Vrijblijvend kennismakingsgesprek van 30 minuten.
- **OG Title:** Contact Vonzie Studio
- **OG Description:** Geen verkooppraatje. We beginnen met luisteren. Neem contact op en ontdek of we bij je restaurant passen.

### Section 1: Page Header

**Current H1:** "Vertel ons over je restaurant"
**Audit:** Strong. Warm, inviting, self-centered on the visitor's business (not Vonzie). Preserve.
**Rating:** Strong

**Current body:** "Geen verkooppraatje. We beginnen met luisteren. Vertel ons wat je restaurant bijzonder maakt, en wij vertellen je of we de juiste match zijn."
**Audit:** Strong. Three sentences, each doing work. "We beginnen met luisteren" is the standout. Preserve.
**Rating:** Strong

### Section 2: Contact Form

**Form labels:** Naam, Restaurantnaam, E-mailadres, Bericht, Hoe heb je ons gevonden? (optioneel)
**Audit:** Strong. Clean, minimal. "Restaurantnaam" immediately signals this is for restaurant owners. Preserve.

**Placeholder text:**
- "Je volledige naam" -- Acceptable
- "De naam van je restaurant" -- Acceptable
- "naam@restaurant.nl" -- Strong. Shows the expected format with a restaurant-relevant domain
- "Vertel ons over je restaurant en wat je zoekt" -- Strong. Open-ended, inviting

**Submit button -- Current:** "Verstuur Bericht"
**Audit:** Acceptable. Functional.
**Proposed:** "Verstuur Je Bericht"
**Rationale:** "Je" makes it personal. Small change, meaningful warmth.

**Submitting state -- Current:** "Versturen..."
**Audit:** Acceptable. Preserve.

**Success state:**
- Current H3: "Bericht verzonden"
- Current body: "We nemen binnen een werkdag contact met je op."
**Audit:** Strong. Clear confirmation + timeline expectation. Preserve.

### Section 2b: Contact Details sidebar

**Response time -- Current:** "We reageren binnen een werkdag. Meestal sneller."
**Audit:** Strong. The "Meestal sneller" addendum is a nice confidence signal without over-promising.

**Book a call section -- Current:** "Boek direct een vrijblijvend kennismakingsgesprek van 30 minuten."
**Current link:** "Boek een Gesprek"
**Audit:** Strong. Clear value (30 min), clear commitment level (vrijblijvend). The link text should point to a real booking URL (currently "#").

### Section 3: What Happens Next

**Current H2:** "Wat er daarna gebeurt"
**Audit:** Strong. Reduces anxiety by making the process visible.

**Steps:**
1. "We lezen je bericht" / "Binnen een werkdag hoor je van ons." -- Strong
2. "Kort kennismakingsgesprek" / "30 minuten, vrijblijvend. We leren je restaurant kennen." -- Strong
3. "Voorstel op maat" / "Een helder plan met tijdlijn en investering." -- Strong. "Investering" instead of "kosten" is a deliberate framing choice. Preserve.

**Rating:** Strong across the board. No changes needed.

---

## Page: Offer Small (/aanbod/small)

### Meta (MISSING -- must add)
- **Title:** Small Pakket | Restaurant Website vanaf EUR 297/maand -- Vonzie Studio
- **Description:** Een professionele restaurant website met custom design, menu-integratie en reserveringssysteem. Geen template. Gebouwd in 8 weken. Vanaf EUR 297/maand.
- **OG Title:** Small -- Restaurant Website Pakket | Vonzie Studio
- **OG Description:** Custom restaurant website met mobiel-first design, menu presentatie en reserveringskoppeling. Van eerste gesprek tot livegang in 8 weken.

### Section 1: Package Header

**Current H1:** "Small"
**Audit:** Needs Work. Just the package name. Misses an opportunity to immediately communicate value.
**Proposed:** "Small" (keep as H1 for SEO/navigation clarity, but add a display-level tagline above or below)
**Proposed tagline:** "Je restaurant, professioneel online."
**Rationale:** Tells the visitor what Small delivers in five words. The package name alone doesn't sell.

**Current badge:** "Ideaal voor starters"
**Audit:** Acceptable. Preserve.

**Current body:** "Een professionele website voor restaurants die een sterke online basis willen. Custom design, geen templates -- gebouwd om gasten naar je deur te brengen."
**Audit:** Strong. Clear positioning, clear anti-template claim. Fix em dash.

**Current CTA:** "Start Jouw Build"
**Audit:** Strong. Architectural language ("Build"), personal ("Jouw"), action-oriented. Preserve.
**Rating:** Strong

### Section 2: What's Included

**Current H2:** "Wat je krijgt"
**Audit:** Strong. Direct, no fluff. Preserve.

**Deliverable 1 -- "Custom Restaurant Website":** "Een website die volledig is ontworpen rond jouw restaurant. Geen template, geen standaard layout -- maar een digitale vertaling van jouw sfeer, keuken en verhaal."
**Audit:** Strong. "Digitale vertaling" is a good metaphor. Fix em dash.

**Deliverable 2 -- "Mobiel-First Design":** "Meer dan 70% van je gasten bekijkt je website op hun telefoon. We ontwerpen eerst voor mobiel, zodat je menu, foto's en reserveringsknop altijd perfect werken."
**Audit:** Strong. Leads with the stat (70%), follows with the implication. Exactly the brand voice pattern.

**Deliverable 3 -- "Menu Presentatie":** "Je menukaart verdient beter dan een PDF. We bouwen een interactieve menupagina die er net zo uitnodigend uitziet als je gerechten -- inclusief seizoensupdates."
**Audit:** Strong. "Beter dan een PDF" is a pain point every restaurant owner recognizes. Fix em dash.

**Deliverable 4 -- "Reserveringssysteem Integratie":** "Directe koppeling met je bestaande reserveringssysteem (Formitable, Couverts, The Fork) of we zetten een nieuw systeem op. Gasten boeken in twee klikken."
**Audit:** Strong. Names real systems (Formitable, Couverts, The Fork) -- this is specificity that builds trust. "Twee klikken" is concrete.

**Deliverable 5 -- "Basis SEO":** "Zodat je gevonden wordt wanneer iemand zoekt op 'restaurant [jouw stad]'. Technische SEO, lokale vermelding, en de juiste structuur voor Google."
**Audit:** Strong. Restaurant-language translation of SEO. Preserve.

**Deliverable 6 -- "Hosting & Onderhoud":** "Snelle, veilige hosting en maandelijks technisch onderhoud. Je hoeft je nergens zorgen over te maken -- wij houden alles draaiende."
**Audit:** Strong. "Nergens zorgen over te maken" is the key emotional benefit. Fix em dash.

### Section 3: Timeline

**Current H2:** "Hoe het werkt"
**Current subtitle:** "Van eerste gesprek tot livegang in 8 weken"
**Audit:** Strong. Subtitle gives the concrete timeframe immediately.

**Timeline steps:** All four steps (Week 1-2 through Week 7-8) are well-written. Strong.
Only note: Step 2 body "tot het goed voelt" is a nice warm touch. Preserve.

### Section 4: FAQ

**Current H2:** "Veelgestelde vragen"
**Audit:** Acceptable. Standard.

**FAQ content:** All four Q&As are well-written, practical, and address real concerns. The contract question (12 months minimum) is transparent.
**Rating:** Strong

### Section 5: Bottom CTA

**Current H2:** "Klaar om jouw restaurant online te brengen?"
**Audit:** Acceptable. Slightly long.
**Proposed:** "Klaar om te bouwen?"
**Rationale:** Shorter, punchier, uses the architectural language. Consistent with other CTA sections.

**Current body:** "Plan een vrijblijvend gesprek. We bespreken wat jouw restaurant nodig heeft en hoe we dat bouwen."
**Audit:** Strong. "Vrijblijvend" reduces friction. Preserve.

**Current CTA Primary:** "Plan een Gesprek" -- Strong. Preserve.
**Current CTA Secondary:** "Vergelijk met Performance" -- Strong. Clear upsell path. Preserve.

---

## Page: Offer Performance (/aanbod/performance)

### Meta (MISSING -- must add)
- **Title:** Performance Pakket | Restaurant Website vanaf EUR 597/maand -- Vonzie Studio
- **Description:** De restaurant website die gasten naar je deur brengt. Geavanceerde SEO, snelheidsoptimalisatie, analytics en maandrapportages. Gebouwd in 10 weken.
- **OG Title:** Performance -- Restaurant Website Pakket | Vonzie Studio
- **OG Description:** Alles van Small, plus geavanceerde SEO, conversie-optimalisatie en maandelijkse rapportages. Voor restaurants die klaar zijn om te groeien.

### Section 1: Package Header

**Current H1:** "Performance"
**Audit:** Same as Small -- just the name. Add tagline.
**Proposed tagline:** "De website die voor je werkt, ook als je keuken dicht is."
**Rationale:** Captures the 24/7 performance angle with restaurant-specific language.

**Current body:** "Voor restaurants die klaar zijn om te groeien. Een website die niet alleen goed eruitziet, maar actief gasten naar je deur brengt."
**Audit:** Strong. Clean two-sentence positioning. Preserve.

**Current CTA:** "Start Jouw Build"
**Audit:** Strong. Consistent with Small page.

### Section 2: What's Included

All 8 deliverables are well-written. Highlights:

**"Alles van Small"** -- Good inheritance framing. Prevents repetition.

**"Geavanceerde SEO & Content Strategie":** "...we optimaliseren voor de zoektermen waar jouw gasten op zoeken, bouwen lokale autoriteit op, en zorgen dat je boven je concurrenten verschijnt."
**Audit:** Strong. Translates SEO into competitive restaurant language.

**"Online Bestel- & Afhaalsysteem":** "...Je gasten bestellen direct via jouw website, niet via een derde partij die commissie rekent."
**Audit:** Strong. Hits the pain point of third-party commission fees (Thuisbezorgd etc.).

**"Content Updates (4x/maand)":** "...Jij stuurt een appje, wij regelen de rest."
**Audit:** Strong. "Een appje" is perfectly calibrated informality -- shows the real workflow.

**Rating:** Strong across the board.

### Section 3: Timeline

**Current subtitle:** "Van strategie tot groei in 10 weken"
**Audit:** Strong. "Groei" instead of "livegang" signals the different ambition level.

**Step 2 -- "Ontwerp & Content Creatie":** "...We helpen met fotografie-advies en schrijven pakkende teksten."
**Audit:** Needs Work. "Pakkende teksten" is slightly generic/marketing-speak.
**Proposed:** "...We adviseren over fotografie en schrijven de teksten die je gasten overtuigen."
**Rationale:** More specific outcome ("overtuigen"), less buzzword-y.

### Section 4: FAQ

**All Q&As are strong.** The Performance vs. Small distinction FAQ is particularly well-written: "Small presenteert je restaurant, Performance laat het groeien."
**Rating:** Strong

### Section 5: Bottom CTA

**Current H2:** "Klaar om te groeien?"
**Audit:** Strong. Mirrors the package positioning.

**Current body:** "Laten we bespreken hoe Performance jouw restaurant naar het volgende niveau brengt."
**Audit:** Needs Work. "Naar het volgende niveau" is a cliche.
**Proposed:** "Laten we bespreken wat Performance voor jouw reserveringen kan betekenen."
**Rationale:** Concrete outcome (reserveringen) instead of abstract metaphor.

---

## Page: Offer Multi-locatie (/aanbod/multi-location)

### Meta (MISSING -- must add)
- **Title:** Multi-locatie Pakket | Restaurant Groep Websites -- Vonzie Studio
- **Description:** Een merk, meerdere locaties, een platform. Centraal contentbeheer met lokale relevantie. Vanaf EUR 397 per locatie per maand. Gebouwd in 14 weken.
- **OG Title:** Multi-locatie -- Restaurant Groep Website | Vonzie Studio
- **OG Description:** Consistente merkbeleving over al je vestigingen. Centraal beheer, locatie-specifieke pagina's en groepsrapportages.

### Section 1: Package Header

**Current H1:** "Multi-locatie"
**Proposed tagline:** "Een merk. Meerdere vestigingen. Een platform."
**Rationale:** Three fragments that mirror the package structure.

**Current body:** "Een merk, meerdere locaties, een platform. Consistente kwaliteit overal, met ruimte voor lokale persoonlijkheid."
**Audit:** Strong. If we use the tagline above, the body should change to avoid repetition.
**Proposed body:** "Voor restaurantgroepen die merkherkenning willen zonder lokale relevantie op te offeren. Centraal sturen, lokaal aanpassen."

**Current CTA:** "Plan een Strategiegesprek"
**Audit:** Strong. Elevated language ("Strategiegesprek" vs "Gesprek") matches the enterprise audience. Preserve.

### Section 2: What's Included

All 6 deliverables are well-written. Fix em dashes throughout.

**"Centraal Merk- & Contentbeheer":** Strong. "Een dashboard" is concrete.
**"Locatie-Specifieke Pagina's":** Strong. Lists specific local elements.
**"Schaalbare Architectuur":** "Open je een nieuwe locatie? We voegen die naadloos toe aan het bestaande systeem."
**Audit:** Strong. Addresses the growth scenario directly.

### Section 3: Timeline

**Current subtitle:** "Van merkstrategie tot lancering in 14 weken"
**Audit:** Strong. Longer timeline reflects the complexity. Preserve.

All four steps are well-written. No changes needed beyond em dash fixes.

### Section 4: FAQ

**All Q&As are practical and well-written.** The pricing FAQ ("De prijs per locatie daalt naarmate je meer locaties toevoegt") is transparent and encourages scale.
**Rating:** Strong

### Section 5: Bottom CTA

**Current H2:** "Klaar om je merk te schalen?"
**Audit:** Strong. "Schalen" is the right word for multi-location.

**Current body:** "Laten we bespreken hoe we jouw restaurantgroep een consistent, krachtig online platform geven."
**Audit:** Acceptable. "Krachtig" is slightly generic.
**Proposed:** "Laten we bespreken hoe een platform eruitziet dat meegroeit met elke nieuwe vestiging."
**Rationale:** Focuses on the growth promise, which is the core value of multi-location.

---

## Page: Projects (/projecten)

### Meta (MISSING -- must add)
- **Title:** Projecten | Restaurant Websites door Vonzie Studio
- **Description:** Van intieme bistro's tot restaurantgroepen met vier locaties. Bekijk de restaurant websites die we gebouwd hebben en de resultaten die ze opleveren.
- **OG Title:** Ons Werk -- Restaurant Websites | Vonzie Studio
- **OG Description:** Elk project vertelt het verhaal van het restaurant. Bekijk onze portfolio van custom restaurant websites.

### Section 1: Page Header

**Current H1:** "Ons werk"
**Audit:** Acceptable. Short and clear, but misses an opportunity for more character.
**Proposed:** "Gebouwd voor restaurants"
**Rationale:** Ties to the "we build" language. Immediately signals the specialization. "Ons werk" could be any agency.

**Current body:** "Van intieme bistro's tot restaurantgroepen -- elk project vertelt het verhaal van het restaurant."
**Audit:** Strong. The range (bistro to group) shows versatility. Fix em dash.

### Section 2: Project Cards

**Current project descriptions are well-written.** Highlights:

- "Van verouderde template naar een website die de seizoensgebonden filosofie vertaalt. +42% online reserveringen." -- Strong. Before/after + metric.
- "Een intieme digitale ervaring die de rust van het restaurant weerspiegelt." -- Strong. Sensory.
- "Een merkidentiteit, vier unieke locaties. Centraal beheer, lokale relevantie." -- Strong. Mirrors the multi-location package language.

**Note:** All project data is placeholder. Real projects, real screenshots, and real metrics must replace these before launch. The copy patterns are good templates to follow.

### Section 3: Bottom CTA

**Current H2:** "Jouw restaurant hoort hier ook bij"
**Audit:** Strong. Inclusive, aspirational without being pushy. Preserve.

**Current body:** "Laten we bespreken wat we voor jouw restaurant kunnen bouwen."
**Audit:** Strong.

**Current CTA:** "Start het Gesprek"
**Audit:** Strong. Variation on "Plan een Gesprek" -- good CTA diversity. Preserve.

---

## Page: Builder Comparison (/builder)

### Meta (MISSING -- must add)
- **Title:** Restaurant Website Bouwen: Zelf Doen of Uitbesteden? | Vonzie Studio
- **Description:** Squarespace, Wix, WordPress of een bureau? Een eerlijke vergelijking voor restauranthouders. Ontdek wanneer DIY werkt en wanneer je een professional nodig hebt.
- **OG Title:** Restaurant Website Bouwen -- De Eerlijke Vergelijking
- **OG Description:** Geen verkooppraatje. De voor- en nadelen van Squarespace, Wix, WordPress en Vonzie Studio voor restaurants.

### Section 1: Page Header

**Current H1:** "Restaurant Website Bouwen: Zelf Doen of Uitbesteden?"
**Audit:** Strong. SEO-optimized (targets "restaurant website bouwen"), frames the honest comparison. Preserve.
**Rating:** Strong

**Current body:** "Een eerlijke vergelijking van de opties voor je restaurant website. Geen verkooppraatje -- gewoon de feiten, zodat jij de juiste keuze kunt maken."
**Audit:** Strong. "Geen verkooppraatje" is becoming a recurring trust signal across the site -- that consistency is good. Fix em dash.

### Section 2: Comparison Cards

**Current H2:** "De opties op een rij"
**Audit:** Strong. Simple, no pretense. Preserve.

**Comparison card content is well-balanced.** The Vonzie Studio card honestly lists cons ("Hogere maandelijkse investering", "Wachttijd", "Niet geschikt als je het zelf wilt doen"). This builds trust.

**Verdicts are well-calibrated:**
- Squarespace: "Goed voor: restaurants die net beginnen en een beperkt budget hebben. Tijdelijk." -- The "Tijdelijk" at the end is strong. Seeds doubt without being aggressive.
- Wix: "Niet voor langetermijngroei." -- Clear.
- WordPress: "Niet voor hands-off eigenaren." -- Addresses the audience directly.
- Vonzie: "Goed voor: restaurants die serieus zijn over hun online aanwezigheid en willen groeien." -- Strong. "Serieus" self-qualifies the audience.

**Rating:** Strong across all cards.

### Section 3: DIY vs Hire

**Current H2:** "Wanneer zelf doen, wanneer uitbesteden?"
**Audit:** Strong. Direct, no fluff.

**Current intro:** "Er is geen verkeerd antwoord. Soms is een DIY-builder precies wat je nodig hebt. Soms niet. Hier is hoe je het verschil weet."
**Audit:** Strong. Generous tone, not condescending.

**DIY checklist items -- all well-calibrated:** "Je hebt minder dan 20 menu-items", "Je hoeft geen online reserveringen", etc. Each one is a genuine use case where DIY works.

**Pro checklist items -- all strong:** "Je menu verandert regelmatig (seizoenen, specials)", "Online reserveringen zijn belangrijk voor je omzet", etc. Each connects a need to a business outcome.

**Rating:** Strong. This is one of the best-written pages on the site.

### Section 4: Bottom CTA

**Current H2:** "Klaar om het anders aan te pakken?"
**Audit:** Strong. Implies the visitor has been doing it wrong without saying so.

**Current body:** "Laten we kijken of Vonzie Studio de juiste fit is voor jouw restaurant."
**Audit:** Strong. Low-pressure. "De juiste fit" is honest -- not every restaurant is a match.

**Current CTA Primary:** "Neem Contact Op"
**Audit:** Acceptable. Generic.
**Proposed:** "Praat met Ons"
**Rationale:** Warmer. "Neem Contact Op" is transactional; "Praat met Ons" is conversational.

**Current CTA Secondary:** "Doe de Assessment"
**Audit:** Strong. Good alternative path for undecided visitors.

---

## Page: Insights (/insights)

### Meta (MISSING -- must add)
- **Title:** Insights | Restaurant Website Tips & Strategie -- Vonzie Studio
- **Description:** Bruikbare kennis over restaurant websites, online vindbaarheid en digitale groei. Geen buzzwords, wel tips die je morgen kunt toepassen.
- **OG Title:** Insights -- Restaurant Website Kennis | Vonzie Studio
- **OG Description:** Tips, strategieen en case studies over restaurant websites. Van menupagina-optimalisatie tot SEO voor restaurants.

### Section 1: Page Header

**Current H1:** "Insights"
**Audit:** Acceptable. Clean but English on a Dutch site. Could be more inviting.
**Proposed:** "Insights"
**Decision:** Keep. The English word is well-established in Dutch business context and the brand uses it in navigation. Changing it would create URL/nav inconsistency.

**Current body:** "Kennis en inzichten over restaurant websites, performance en online groei. Geen buzzwords, wel bruikbare tips."
**Audit:** Strong. "Geen buzzwords, wel bruikbare tips" is the brand voice -- reject the fluff, deliver the substance.

### Section 2: Featured Article

**Article titles are strong.** Highlights:
- "Waarom je menupagina 3x meer verkeer krijgt dan je homepage" -- Strong. Specific stat, counterintuitive claim, makes you want to read.
- "Wat een restaurant website echt kost in 2026" -- Strong. Addresses the #1 question every prospect has.
- "De 5-seconden test: vult jouw website stoelen?" -- Strong. "Stoelen" instead of "conversions."
- "Mobiele menu's: waarom 73% van je gasten je menu op hun telefoon leest" -- Strong. Specific stat.

**Note:** These are placeholder articles. The titles and excerpts are good content strategy -- preserve them as the editorial calendar.

### Section 3: Bottom CTA

**Current H2:** "Liever direct advies?"
**Audit:** Strong. Natural transition from reading to action.

**Current body:** "We denken graag mee over jouw restaurant website. Vrijblijvend, uiteraard."
**Audit:** Strong. "Uiteraard" is a nice touch -- makes the "no obligation" feel like it goes without saying.

**CTAs:** "Neem Contact Op" + "Doe de Assessment"
**Audit:** Acceptable. Same generic "Neem Contact Op" issue.
**Proposed Primary:** "Stel Je Vraag"
**Rationale:** Coming from the insights page, the visitor likely has a specific question. Match that intent.

---

## Page: Assessment (/assessment)

### Meta (MISSING -- must add)
- **Title:** Assessment | Welk Website Pakket Past bij Jouw Restaurant? -- Vonzie Studio
- **Description:** Beantwoord 6 vragen in 2 minuten en ontdek welk website pakket het beste bij jouw restaurant past. Persoonlijke aanbeveling, geen verplichtingen.
- **OG Title:** Restaurant Website Assessment | Vonzie Studio
- **OG Description:** 6 vragen, 2 minuten. Ontdek of Small, Performance of Multi-locatie het beste bij jouw restaurant past.

### Section 1: Intro

**Current H1:** "Ontdek welk plan bij jouw restaurant past"
**Audit:** Strong. Clear value proposition. Preserve.

**Current body:** "6 vragen, 2 minuten. Je krijgt een persoonlijke aanbeveling."
**Audit:** Strong. Sets time expectation. "Persoonlijke" makes it feel tailored. Preserve.

### Section 2: Question Flow

**Question text quality audit:**

1. "Wat voor restaurant heb je?" -- Strong. Simple.
2. "Hoe staat je huidige website ervoor?" -- Strong. Conversational.
3. "Wat is je belangrijkste doel?" -- Strong. Direct.
4. "Wat is je comfortzone qua investering?" -- Strong. "Comfortzone" is better than "budget" -- less clinical.
5. "Wanneer wil je live?" -- Strong. Short.
6. "Wat is voor jou het belangrijkst?" -- Strong.

**Answer options are all well-written.** The tone is conversational and the options cover realistic scenarios.

**Emoji usage in answer options:** Replace with simple SVG icons (house, building, party-hat, etc.) per brand guidelines. Functional but off-brand visually.

**Navigation text:** "Vorige vraag" -- Simple, clear. Preserve.

### Section 3: Results

**Current H2:** "Onze aanbeveling voor jouw restaurant"
**Audit:** Strong. Personal, authoritative.

**Recommendation descriptions:** All three (Small, Performance, Multi-locatie) are well-written and match the package page copy.

**Reasoning text is strong.** "Jouw ambities vragen om meer dan een standaard website" (for Performance) -- respectful, specific.

**CTA Primary:** "Plan een Gesprek" -- Strong. Consistent.
**CTA Secondary:** "Bekijk Pakketdetails" -- Strong. Clear next step.

**Reset text:** "Assessment opnieuw doen" -- Acceptable. Preserve.

---

## Missing Pages / Copy

### 404 Page (NOT YET IMPLEMENTED)

**Proposed H1:** "Deze pagina bestaat niet"
**Proposed body:** "Misschien is het menu veranderd, of heb je een verkeerd adres. Geen zorgen -- we helpen je terug."
**Proposed CTA Primary:** "Naar de Homepage" -> /
**Proposed CTA Secondary:** "Bekijk Ons Werk" -> /projecten
**Tone:** Warm, helpful, brief. No jokes -- the brand voice is understated, not quirky.

### Privacy Page (/privacy -- NOT YET IMPLEMENTED)

Meta title: "Privacyverklaring | Vonzie Studio"
Meta description: "Hoe Vonzie Studio omgaat met je gegevens. Lees onze privacyverklaring."
**Note:** Requires legal content. Copywriter provides the page shell; legal review provides the content.

### Voorwaarden Page (/voorwaarden -- NOT YET IMPLEMENTED)

Meta title: "Algemene Voorwaarden | Vonzie Studio"
Meta description: "De algemene voorwaarden van Vonzie Studio. Lees wat je van ons kunt verwachten en wat wij van jou vragen."
**Note:** Same as privacy -- legal content required.

---

## Alt Text Recommendations

### Homepage
- Hero background: "Sfeerbeeld van een warm verlicht restaurant interieur met gedekte tafels" (or actual restaurant photo description)
- Philosophy section image: "Restaurantkeuken met chef die een gerecht opmaakt onder warm licht"
- Stats overlay: decorative, use `alt=""`

### About
- Founder image: "[Naam founder] van Vonzie Studio" (use actual name)
- Accent block: decorative, use `alt=""`

### Projects
- Each project screenshot: "[Restaurantnaam] website getoond op desktop en mobiel" (per project)

### Insights
- Article thumbnails: Brief description of article topic visual, e.g., "Menupagina van een restaurant op een mobiele telefoon"

---

## Global Copy Patterns

### CTA Button Writing Rules
1. Button text must complete "Ik wil..." -- "Plan een Gesprek" (I want to plan a conversation), "Start Jouw Build" (I want to start my build)
2. Primary CTAs use action verbs: Plan, Start, Bekijk, Ontdek, Vertel
3. Secondary CTAs use softer verbs: Bekijk, Vergelijk, Doe, Lees
4. Never repeat the same CTA text twice on one page
5. Avoid generic: "Meer Info", "Lees Meer", "Klik Hier", "Get Started"
6. CTA text should stay under 4 words where possible

### CTA Consistency Map (proposed)

| Page | Primary CTA | Secondary CTA |
|------|------------|---------------|
| Homepage Hero | Bekijk de Pakketten | Bekijk Ons Werk |
| Homepage CTA | Plan een Gesprek | Doe de Assessment |
| Offers Hub | Start de Assessment | (per-card CTAs) |
| Offer Small | Start Jouw Build | Plan een Gesprek |
| Offer Performance | Start Jouw Build | Plan een Gesprek |
| Offer Multi | Plan een Strategiegesprek | Vergelijk met Performance |
| Projects | Start het Gesprek | -- |
| About | Vertel Over Je Restaurant | Bekijk Ons Werk |
| Contact | Verstuur Je Bericht | Boek een Gesprek |
| Insights | Stel Je Vraag | Doe de Assessment |
| Builder | Praat met Ons | Doe de Assessment |
| Assessment Results | Plan een Gesprek | Bekijk Pakketdetails |

### Pricing Copy Rules
1. Always show the number prominently with currency symbol and period: "EUR 297 /maand"
2. Never hide pricing behind "Neem contact op" for standard packages
3. Use "investering" in body copy, "prijs" or the number in UI elements
4. Monthly framing is the default. Never show annual totals unless comparing value.
5. For Multi-locatie, always append "/locatie/maand" to prevent confusion

### Case Study Headline Pattern
Format: "[Before state] naar [after outcome]. [Metric]."
Examples:
- "Van verouderde template naar een website die de seizoensgebonden filosofie vertaalt. +42% online reserveringen."
- "Van PDF-menu naar interactieve kaart. Gemiddeld 3 minuten langer op de menupagina."

### Insight Article Title Pattern
Lead with the surprising fact or specific number. Use a colon or period to separate the hook from the topic.
Examples:
- "Waarom je menupagina 3x meer verkeer krijgt dan je homepage"
- "Wat een restaurant website echt kost in 2026"
- "De 5-seconden test: vult jouw website stoelen?"

### Tone Shifts by Page (Reference)

| Page | Primary Tone | Key Phrase |
|------|-------------|------------|
| Homepage | Confident, cinematic | "net zo hard werkt als je keuken" |
| Offers Hub | Clear, transparent | "Geen verborgen kosten" |
| Offer Detail | Precise, systematic | "Wat je krijgt" |
| Projects | Observational, specific | "elk project vertelt het verhaal" |
| About | Warm, focused | "Een ding, goed" |
| Contact | Warm, low-friction | "We beginnen met luisteren" |
| Insights | Knowledgeable, generous | "Geen buzzwords, wel bruikbare tips" |
| Builder | Honest, generous | "Geen verkooppraatje" |
| Assessment | Efficient, personal | "6 vragen, 2 minuten" |

---

## Schema Markup Notes (for Developer)

- **Homepage:** `Organization` schema with name, url, logo, contactPoint. `WebSite` schema with `SearchAction`.
- **Offer pages:** `Service` schema per package with name, description, offers (pricing).
- **All inner pages:** `BreadcrumbList` schema.
- **Insights articles:** `BlogPosting` schema with headline, datePublished, author, description.
- **FAQ sections (Small, Performance, Multi):** `FAQPage` schema wrapping each question/answer pair.
- **Contact page:** `ContactPoint` schema with email, telephone, contactType.

---

## Consolidated Change List (Priority Order)

### Must Fix (Content/Trust)
1. Replace placeholder phone number (+31 6 12 34 56 78) with real number
2. Replace placeholder KvK number with real number
3. Replace placeholder project data with real case studies and screenshots
4. Add meta descriptions, OG titles, and OG descriptions to all pages
5. Fix all em dashes to double hyphens (--) site-wide
6. Add 404 page with copy above

### Should Fix (Brand Voice)
7. Replace emoji icons in Offers "Always Included" section with SVG icons
8. Replace emoji icons in Assessment answer options with SVG icons
9. About page hero body -- rewrite to differentiate from homepage (see proposal above)
10. Homepage pricing buttons "Meer Details" -> package-specific labels
11. Offers hub card CTAs "Meer over..." -> "Ontdek..."
12. Various CTA refinements per page (see individual audits)

### Nice to Have (Polish)
13. Add taglines to offer detail page H1s
14. Protocol step 2 body rewrite (more architectural)
15. About stats H2 "De cijfers spreken" -> "In cijfers"
16. About philosophy H2 "Onze aanpak" -> "Drie principes. Elk project."
17. Various body copy tweaks noted per-page

---

## Appendix: Full Em Dash Inventory

Every em dash instance found in the source code that must be replaced:

- Hero.jsx body: "Geen templates, geen compromissen -- alleen websites..."
- About.jsx hero body: "Geen templates, geen compromissen -- alleen websites..."
- About.jsx story P1: "...alsof hij in 2016 is gebouwd -- en sindsdien..."
- About.jsx principle 1: "...verdient zijn plek -- net als elk gerecht..."
- Offers.jsx card descriptions: multiple instances
- OfferSmall.jsx: deliverable descriptions (multiple)
- OfferPerformance.jsx: deliverable descriptions (multiple)
- OfferMulti.jsx: deliverable descriptions (multiple)
- Builder.jsx: header body, comparison cons
- Layout.jsx footer tagline: "Niet decoreren -- presteren"

**Rule:** Search for the Unicode character U+2014 (em dash) and all instances of the simple "--" that might render as em dashes in JSX. Replace with literal double hyphens where appropriate, or restructure the sentence to use commas, parentheses, or periods.

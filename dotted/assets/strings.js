/*
  Testi della landing di Dotted, in italiano e in inglese.
  Le promesse sul prodotto vengono dalle schede degli store (mobile/fastlane/metadata nel repository
  dell'app) e dall'informativa: prima di aggiungerne una nuova, verificarla lì.
*/
window.TB_I18N = {
  en: {
    page_title: 'Dotted – Your world, one dot at a time',
    skip: 'Skip to content',
    nav_sources: 'How it works', nav_passport: 'Passport', nav_trips: 'Trips', nav_friends: 'Friends',
    nav_cta: 'Get Dotted',

    hero_title: 'Your world, one dot at a&nbsp;time.',
    hero_lead: "Your camera roll and Google Maps already know where you've been. Dotted turns your photos, your Timeline and your lists into a map with a dot for every place.",
    hero_note: 'For iPhone, iPad and Android.',
    globe_label: 'An interactive globe: tap a place to put a dot on it',
    hp_title: 'My passport', hp_reset: 'Start from zero',
    hp_hint: "Tap the globe where you've been. Drag to spin it.",
    u_places: 'places', u_countries: 'countries', u_continents: 'continents',

    src_title: 'Years of travel in two minutes.',
    src_lead: "You don't type anything. Dotted fills the map from your Google Maps Timeline and lists and from the photos in your camera roll.",
    src1_t: 'Your Google Maps Timeline',
    src1_d: "Google Maps remembers where you've been. Export your Timeline, open it in Dotted and every place away from home becomes a dot. The file stays on your phone.",
    src2_t: 'Your Google Maps lists',
    src2_d: 'Restaurants, beaches, the places from that Lisbon trip: a saved list becomes a trip in one tap. When the list changes, refresh the trip and your edits stay.',
    src3_t: 'The photos in your camera roll',
    src3_d: 'Dotted only reads where and when you took your photos, and finds your trips, cities and stops. Your photos stay on your phone.',

    home_title: 'Open the app: your world is a&nbsp;globe.',
    home_lead: 'Under the globe sits a sheet with three tabs. Pull it up, tap a trip or a friend, and the globe turns to meet it.',
    tab_passport: 'Passport', tab_trips: 'Trips', tab_friends: 'Friends',
    home_p: 'Countries, regions, continents and stamps, filling up on their own.',
    home_t: 'Every trip with its places, its days and its own color.',
    home_f: "Their places next to yours, and the ones you've seen together.",
    home_caption: 'Interactive preview with sample data. Tap the tabs and the rows, drag the sheet.',

    pp_title: 'A real passport to flip&nbsp;through.',
    pp_lead: 'It fills up on its own. Watch your countries, regions and continents grow, and collect stamps: capitals, oceans, UNESCO sites, a whole country region by region.',
    studio_title: 'Customize',
    studio_sub: "In the app it's the Studio: cover, name and the colors of your map.",
    studio_name: 'Name on the passport', studio_name_ph: 'Your name',
    studio_cover: 'Cover',
    studio_hint: 'Tap the bottom half to turn the page, the top half to go back.',

    trip_title: 'Relive every day.',
    trip_lead: 'Every trip has its day-by-day itinerary, with places and times. A story for each day, ready to post.',
    trip_name: 'Portugal on the road',
    trip_caption: 'A sample trip. In the app, the places come from your photos, your lists or your Timeline.',

    fr_title: 'Travel with friends.',
    fr_lead: "Invite friends with a link and plan the trip together: everyone adds places and days, and every place counts in everyone's passport.",
    fr_1: "See the places you've been together on one map.",
    fr_2: 'Your photos stay yours: everyone only sees their own.',
    fr_3: 'Friends see the places in your passport as approximate points, without names, dates or photos.',
    fr_flip: 'Turn the postcard over', fr_postcard: 'Postcard',
    fr_hand: 'Memories are better together.',
    fr_n_friends: 'Friends', fr_n_trips: 'Trips together', fr_n_places: 'Places together',
    fr_me: 'You', fr_alice: 'Alice', fr_both: 'Together',
    fr_caption: 'Tap the postcard to turn it over.',

    sh_title: 'Your map, ready to share.',
    sh_lead: 'Every trip becomes an image worth posting: story, portrait, square, landscape or a sticker to put over one of your photos. Pick the style and colors, show countries, cities, UNESCO sites, parks and peaks.',
    sh_story: 'Story', sh_square: 'Square', sh_landscape: 'Landscape', sh_sticker: 'Sticker',
    alt_story: 'A 9:16 story: a world map with visited countries and the numbers of the passport',
    alt_square: 'A square map in forest green', alt_landscape: 'A landscape world map in lavender', alt_sticker: 'A transparent map sticker',

    pr1_t: 'Your photos stay on your phone',
    pr1_d: 'Dotted only reads where and when they were taken, and your Timeline file never leaves the phone. Only the places it finds are kept.',
    pr2_t: 'Always with you',
    pr2_d: 'Your passport and the trip you pick in Home Screen widgets, with your places safe in your account and on all your devices.',
    pr3_t: 'Every corner of the map',
    pr3_d: 'Countries, regions, capitals, UNESCO sites, parks and peaks: the map knows them, and so does your passport.',

    cl_title: 'How much of the world have you&nbsp;seen?',
    cl_sub: 'Open Dotted and watch your map fill up.',
    cl_sub_n: 'You put {n} on the globe up there. Dotted finds all the others for you.',
    footer_by: 'An app by <a href="../">Tanabytes</a>',
    contact: 'Contact', privacy: 'Privacy policy',
    dock_sub: 'Your travel map', dock_cta: 'Get it',

    /* testi usati dallo script */
    store_ios_top: 'Download on the', store_ios: 'App Store',
    store_play_top: 'Get it on', store_play: 'Google Play',
    sea: 'Open sea: no stamp here', dot_in: 'A place in {c}',
    n_place: ['place', 'places'], n_dot: ['dot', 'dots'],
    stamp_new: 'New stamp',
    cont: { Europe: 'Europe', Asia: 'Asia', Africa: 'Africa', 'North America': 'North America', 'South America': 'South America', Oceania: 'Oceania', Antarctica: 'Antarctica' },

    src_file: 'Timeline.json', src_file_sub: 'Exported from Google Maps',
    src_years: 'years of Timeline', src_res_timeline: '{p} places in {c} countries, from {y0} to {y1}',
    src_list_title: 'Portugal on the road', src_list_sub: 'Google Maps list · {n} places',
    src_res_list: 'A new trip: {n} places, in one tap',
    src_photo_only: 'Only where and when',
    src_res_photos: '3 trips found: Sicily, Paris, Lisbon',

    ph_passport: 'Passport', ph_open: 'Open the passport', ph_custom: 'Customize',
    ph_stats: '{c} countries · {k} continents', ph_places: 'Places', ph_stamps: 'Stamps', ph_countries: 'Countries',
    ph_trips: 'Trips', ph_friends: 'Friends', ph_add: 'Add friends',
    ph_since: 'since {y}', ph_days: '{d} days · {p} places', ph_fr_line: '{t} trips · {c} countries',
    ph_stamps_n: '{n} stamps',

    book_cover_word: 'Passport', book_issuer: 'Dotted', book_holder: 'Traveller',
    book_open: 'Open the passport', book_page: 'Page {a} of {b}', book_cover_label: 'Cover',
    covers: { foresta: 'Forest', notte: 'Night', bordeaux: 'Bordeaux', terracotta: 'Terracotta', inchiostro: 'Ink' },
    bk_type: 'Type', bk_code: 'Code', bk_no: 'No.', bk_holder: 'Holder', bk_first: 'First trip', bk_sig: 'Holder’s signature',
    vs_valid: 'Valid for', vs_stay: 'Duration', vs_world: 'All the world', vs_forever: 'Unlimited', bp_default: 'All my places',
    bp_data: 'Passport · Holder', bp_name: 'Name', bp_since: 'Travelling since', bp_places: 'Places', bp_countries: 'Countries', bp_cont: 'Continents', bp_regions: 'Regions',
    bp_visa: 'Visa · The world', bp_world: 'Around the world', bp_wonders: 'The seven wonders', bp_edge: 'Edges of the world',
    bp_culture: 'Capitals and UNESCO', bp_region: 'Countries explored', bp_entries: 'Entries', bp_back: 'The end, for now',
    bp_back_sub: 'Every new place adds a page.',
    st: {
      europe: 'Europe', asia: 'Asia', namerica: 'N. America', samerica: 'S. America', africa: 'Africa', oceania: 'Oceania',
      countries: 'Countries', wonder1: 'Colosseum', wonder2: 'Machu Picchu', wonder3: 'Chichén Itzá',
      hemis: 'Both hemispheres', arctic: 'Arctic circle', ocean: 'Oceans', deadsea: 'Dead Sea',
      unesco: 'UNESCO sites', capitals: 'Capitals', rome: 'Rome', halfsl: 'Sri Lanka', regions: 'regions', parks: 'US national parks',
      italy: 'Italy', japan: 'Japan', iceland: 'Iceland', peru: 'Peru', portugal: 'Portugal', usa: 'United States'
    },

    trip_meta: '{d} days · {p} places · {r} regions',
    trip_all: 'All', trip_day: 'Day {n}',
    days: [
      { t: 'Lisbon', s: ['09:40 · Alfama', '12:30 · Time Out Market', '18:50 · Miradouro da Senhora do Monte'] },
      { t: 'Sintra and Cascais', s: ['10:00 · Pena Palace', '15:20 · Cabo da Roca', '19:00 · Cascais'] },
      { t: 'Óbidos and Nazaré', s: ['10:30 · Óbidos', '16:40 · Nazaré, Sítio'] },
      { t: 'Coimbra', s: ['11:00 · University of Coimbra', '17:30 · Baixa'] },
      { t: 'Porto and the Douro', s: ['10:15 · Ribeira, Porto', '16:00 · Pinhão'] }
    ]
  },

  it: {
    page_title: 'Dotted – Il tuo mondo, un puntino alla volta',
    skip: 'Vai al contenuto',
    nav_sources: 'Come funziona', nav_passport: 'Passaporto', nav_trips: 'Viaggi', nav_friends: 'Amici',
    nav_cta: 'Scarica Dotted',

    hero_title: 'Il tuo mondo, un puntino alla&nbsp;volta.',
    hero_lead: 'La tua galleria e Google Maps sanno già dove sei stato. Dotted trasforma foto, spostamenti e liste in una mappa con un puntino per ogni posto.',
    hero_note: 'Per iPhone, iPad e Android.',
    globe_label: 'Un globo interattivo: tocca un posto per metterci un puntino',
    hp_title: 'Il mio passaporto', hp_reset: 'Ricomincia da zero',
    hp_hint: 'Tocca il globo dove sei stato. Trascinalo per farlo girare.',
    u_places: 'posti', u_countries: 'paesi', u_continents: 'continenti',

    src_title: 'Anni di viaggi in due minuti.',
    src_lead: 'Non devi scrivere niente. Dotted riempie la mappa dai tuoi spostamenti e dalle liste di Google Maps e dalle foto della tua galleria.',
    src1_t: 'I tuoi spostamenti di Google Maps',
    src1_d: 'Google Maps ricorda dove sei stato. Esporta i tuoi spostamenti, aprili in Dotted e ogni posto lontano da casa diventa un puntino. Il file resta sul telefono.',
    src2_t: 'Le tue liste di Google Maps',
    src2_d: 'Ristoranti, spiagge, i posti del viaggio a Lisbona: una lista salvata diventa un viaggio con un tocco. Quando cambi la lista, aggiorni il viaggio e le tue modifiche restano.',
    src3_t: 'Le foto della tua galleria',
    src3_d: 'Dotted legge solo dove e quando hai scattato le foto e ritrova viaggi, città e soste. Le foto restano sul telefono.',

    home_title: "Apri l'app: il tuo mondo è un&nbsp;globo.",
    home_lead: 'Sotto il globo c’è un foglio con tre schede. Tiralo su, tocca un viaggio o un amico e il globo gira fin lì.',
    tab_passport: 'Passaporto', tab_trips: 'Viaggi', tab_friends: 'Amici',
    home_p: 'Paesi, regioni, continenti e timbri, che si riempiono da soli.',
    home_t: 'Ogni viaggio con i suoi posti, i suoi giorni e il suo colore.',
    home_f: 'I loro posti accanto ai tuoi, e quelli visti insieme.',
    home_caption: 'Anteprima interattiva con dati di esempio. Tocca le schede e le righe, trascina il foglio.',

    pp_title: 'Un passaporto vero da&nbsp;sfogliare.',
    pp_lead: 'Si riempie da solo. Guarda crescere paesi, regioni e continenti visitati e colleziona i timbri: capitali, oceani, siti UNESCO, un paese intero regione per regione.',
    studio_title: 'Personalizza',
    studio_sub: 'Nell’app è lo Studio: copertina, nome e colori della tua mappa.',
    studio_name: 'Nome sul passaporto', studio_name_ph: 'Il tuo nome',
    studio_cover: 'Copertina',
    studio_hint: 'Tocca la metà di sotto per voltare pagina, quella di sopra per tornare indietro.',

    trip_title: 'Rivivi ogni giorno.',
    trip_lead: 'Ogni viaggio ha il suo itinerario giorno per giorno, con i posti e gli orari. Una storia per ogni giorno, pronta da pubblicare.',
    trip_name: 'Portogallo on the road',
    trip_caption: 'Un viaggio di esempio. Nell’app i posti arrivano dalle foto, dalle liste o dagli spostamenti.',

    fr_title: 'In viaggio con gli amici.',
    fr_lead: 'Invita gli amici con un link e organizzate il viaggio insieme: ognuno aggiunge posti e giorni, e ogni posto conta nel passaporto di tutti.',
    fr_1: 'Ritrovate sulla mappa i posti visti insieme.',
    fr_2: 'Le foto restano tue: ognuno vede solo le proprie.',
    fr_3: 'Gli amici vedono i posti del tuo passaporto come punti approssimati, senza nomi, date o foto.',
    fr_flip: 'Gira la cartolina', fr_postcard: 'Cartolina',
    fr_hand: 'I ricordi sono più belli insieme.',
    fr_n_friends: 'Amici', fr_n_trips: 'Viaggi insieme', fr_n_places: 'Posti insieme',
    fr_me: 'Tu', fr_alice: 'Alice', fr_both: 'Insieme',
    fr_caption: 'Tocca la cartolina per girarla.',

    sh_title: 'La mappa da condividere, già pronta.',
    sh_lead: "Ogni viaggio diventa un'immagine da pubblicare: storia, ritratto, quadrato, orizzontale o sticker da mettere sopra una tua foto. Scegli stile e colori, mostra paesi, città, siti UNESCO, parchi e vette.",
    sh_story: 'Storia', sh_square: 'Quadrato', sh_landscape: 'Orizzontale', sh_sticker: 'Sticker',
    alt_story: 'Una storia 9:16: la mappa del mondo con i paesi visitati e i numeri del passaporto',
    alt_square: 'Una mappa quadrata verde bosco', alt_landscape: 'Una mappa del mondo orizzontale color lavanda', alt_sticker: 'Uno sticker trasparente della mappa',

    pr1_t: 'Le foto restano sul telefono',
    pr1_d: 'Dotted legge solo dove e quando sono state scattate, e il file degli spostamenti non lascia il telefono. Restano solo i posti che trova.',
    pr2_t: 'Sempre con te',
    pr2_d: 'Il passaporto e il viaggio che scegli nei widget della schermata Home, con i tuoi posti al sicuro nel tuo account e su tutti i tuoi dispositivi.',
    pr3_t: 'Ogni angolo della mappa',
    pr3_d: 'Paesi, regioni, capitali, siti UNESCO, parchi e vette: la mappa li conosce, e il tuo passaporto pure.',

    cl_title: 'Quanto mondo hai già&nbsp;visto?',
    cl_sub: 'Apri Dotted e guarda la tua mappa riempirsi.',
    cl_sub_n: 'Sul globo qui sopra ne hai messi {n}. Tutti gli altri Dotted li trova da solo.',
    footer_by: 'Un’app di <a href="../">Tanabytes</a>',
    contact: 'Contatti', privacy: 'Privacy',
    dock_sub: 'La mappa dei tuoi viaggi', dock_cta: 'Scarica',

    store_ios_top: 'Scarica su', store_ios: 'App Store',
    store_play_top: 'Disponibile su', store_play: 'Google Play',
    sea: 'Mare aperto: qui niente timbro', dot_in: 'Un posto in {c}',
    n_place: ['posto', 'posti'], n_dot: ['puntino', 'puntini'],
    stamp_new: 'Nuovo timbro',
    cont: { Europe: 'Europa', Asia: 'Asia', Africa: 'Africa', 'North America': 'America del Nord', 'South America': 'America del Sud', Oceania: 'Oceania', Antarctica: 'Antartide' },

    src_file: 'Cronologia.json', src_file_sub: 'Esportato da Google Maps',
    src_years: 'anni di spostamenti', src_res_timeline: '{p} posti in {c} paesi, dal {y0} al {y1}',
    src_list_title: 'Portogallo on the road', src_list_sub: 'Lista di Google Maps · {n} posti',
    src_res_list: 'Un viaggio nuovo: {n} posti, con un tocco',
    src_photo_only: 'Solo dove e quando',
    src_res_photos: '3 viaggi trovati: Sicilia, Parigi, Lisbona',

    ph_passport: 'Passaporto', ph_open: 'Apri il passaporto', ph_custom: 'Personalizza',
    ph_stats: '{c} paesi · {k} continenti', ph_places: 'Posti', ph_stamps: 'Timbri', ph_countries: 'Paesi',
    ph_trips: 'Viaggi', ph_friends: 'Amici', ph_add: 'Aggiungi amici',
    ph_since: 'dal {y}', ph_days: '{d} giorni · {p} posti', ph_fr_line: '{t} viaggi · {c} paesi',
    ph_stamps_n: '{n} timbri',

    book_cover_word: 'Passaporto', book_issuer: 'Dotted', book_holder: 'Viaggiatore',
    book_open: 'Apri il passaporto', book_page: 'Pagina {a} di {b}', book_cover_label: 'Copertina',
    covers: { foresta: 'Foresta', notte: 'Notte', bordeaux: 'Bordeaux', terracotta: 'Terracotta', inchiostro: 'Inchiostro' },
    bk_type: 'Tipo', bk_code: 'Codice', bk_no: 'Numero', bk_holder: 'Titolare', bk_first: 'Primo viaggio', bk_sig: 'Firma del titolare',
    vs_valid: 'Valido per', vs_stay: 'Durata', vs_world: 'Tutto il mondo', vs_forever: 'Illimitata', bp_default: 'Tutti i miei posti',
    bp_data: 'Passaporto · Titolare', bp_name: 'Nome', bp_since: 'In viaggio dal', bp_places: 'Posti', bp_countries: 'Paesi', bp_cont: 'Continenti', bp_regions: 'Regioni',
    bp_visa: 'Visto · Il mondo', bp_world: 'Il giro del mondo', bp_wonders: 'Le sette meraviglie', bp_edge: 'Ai confini del mondo',
    bp_culture: 'Capitali e UNESCO', bp_region: 'Paesi esplorati', bp_entries: 'Ingressi', bp_back: 'Fine, per ora',
    bp_back_sub: 'Ogni posto nuovo aggiunge una pagina.',
    st: {
      europe: 'Europa', asia: 'Asia', namerica: 'Nord America', samerica: 'Sud America', africa: 'Africa', oceania: 'Oceania',
      countries: 'Paesi', wonder1: 'Colosseo', wonder2: 'Machu Picchu', wonder3: 'Chichén Itzá',
      hemis: 'Due emisferi', arctic: 'Circolo polare', ocean: 'Oceani', deadsea: 'Mar Morto',
      unesco: 'Siti UNESCO', capitals: 'Capitali', rome: 'Roma', halfsl: 'Sri Lanka', regions: 'regioni', parks: 'Parchi USA',
      italy: 'Italia', japan: 'Giappone', iceland: 'Islanda', peru: 'Perù', portugal: 'Portogallo', usa: 'Stati Uniti'
    },

    trip_meta: '{d} giorni · {p} posti · {r} regioni',
    trip_all: 'Tutto', trip_day: 'Giorno {n}',
    days: [
      { t: 'Lisbona', s: ['09:40 · Alfama', '12:30 · Time Out Market', '18:50 · Miradouro da Senhora do Monte'] },
      { t: 'Sintra e Cascais', s: ['10:00 · Palazzo di Pena', '15:20 · Cabo da Roca', '19:00 · Cascais'] },
      { t: 'Óbidos e Nazaré', s: ['10:30 · Óbidos', '16:40 · Nazaré, Sítio'] },
      { t: 'Coimbra', s: ['11:00 · Università di Coimbra', '17:30 · Baixa'] },
      { t: 'Porto e il Douro', s: ['10:15 · Ribeira, Porto', '16:00 · Pinhão'] }
    ]
  }
};

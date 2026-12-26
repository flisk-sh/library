// What kind of thing an article is about, as one word of a fixed list, or nothing (docs/adr/0001, flisk-sh/trends ADR 0007). It is read
// from the short description that Wikipedia gives ("Species of mammal"), and only that word leaves this file, in `data-flisk-topic`
// on the page. The title is used to refuse, never to choose. No list, no log, no model.

// Kinds of things, as phrases in a description. Analytics has the same ids in its src/topics.js and drops every other.
const KINDS = {
  ai: ['large language model', 'machine learning', 'neural network', 'chatbot'],
  animals: ['species of mammal', 'species of bird', 'species of fish', 'species of reptile', 'species of insect', 'species of amphibian', 'species of spider', 'genus of mammals', 'genus of birds', 'genus of reptiles', 'genus of insects', 'dinosaur', 'dog breed', 'breed of dog', 'cat breed', 'horse breed', 'domesticated', 'mammal', 'mammals', 'class of animals', 'family of birds', 'family of mammals', 'order of insects', 'order of mammals', 'hunderasse', 'art der gattung', 'säugetiere', 'espèce de mammifères', "espèce d'oiseaux", 'especie de mamífero', 'especie de ave', 'specie di mammifero', 'specie di uccello', 'вид ссавців', 'вид птахів', 'вид птиц', 'вид млекопитающих', 'gatunek ssaka', 'gatunek ptaka'],
  art: ['painting by', 'sculpture by', 'art movement', 'art museum', 'art style', 'visual art', 'gemälde von', 'kunststil', 'tableau de', 'pintura de', 'dipinto di'],
  books: ['novel by', 'book by', 'poem by', 'short story by', 'book series', 'literary genre', 'comic book series', 'manga series', 'roman von', 'roman de', 'novela de', 'romanzo di', 'роман'],
  buildings: ['skyscraper', 'architectural style', 'suspension bridge', 'bridge in', 'castle in', 'tower in', 'palace in', 'building in', 'hochhaus', 'baustil'],
  cars: ['car model', 'automobile manufacturer', 'sports car', 'motorcycle', 'automaker', 'car manufacturer', 'automodell', 'pkw-modell', 'modèle automobile'],
  city: ['capital city', 'capital of', 'capital and largest city', 'city in', 'town in', 'country in', 'island in', 'hauptstadt', 'stadt in', 'capitale de', 'ville de', 'capital de', 'ciudad de', 'città', 'столиця', 'місто', 'столица', 'город', 'miasto', 'stolica', 'mesto'],
  computers: ['programming language', 'operating system', 'web browser', 'software', 'computer', 'video game console', 'file format', 'database management system', 'search engine', 'programmiersprache', 'betriebssystem', 'langage de programmation', "système d'exploitation", 'lenguaje de programación', 'linguaggio di programmazione', 'мова програмування', 'язык программирования', 'język programowania', 'programski jezik'],
  films: ['film by', 'film directed by', 'television series', 'tv series', 'animated film', 'film series', 'science fiction film', 'comedy film', 'fernsehserie', 'film von', 'film de', 'série télévisée', 'película de', 'serie de televisión', 'film di', 'serie televisiva', 'фільм', 'фильм', 'телесеріал', 'телесериал'],
  food: ['dish', 'fruit', 'vegetable', 'bread', 'cheese', 'dessert', 'pastry', 'soup', 'sauce', 'spice', 'cuisine', 'pasta', 'foodstuff', 'gericht', 'gebäck', 'käsesorte', 'gewürz', 'plat', 'dessert', 'fromage', 'plato', 'postre', 'piatto', 'formaggio', 'страва', 'блюдо', 'potrawa', 'jed'],
  games: ['video game', 'board game', 'card game', 'video game series', 'strategy game', 'puzzle game', 'computerspiel', 'brettspiel', 'jeu vidéo', 'jeu de société', 'videojuego', 'juego de mesa', 'videogioco', 'відеогра', 'компьютерная игра', 'gra komputerowa'],
  history: ['historical period', 'ancient civilization', 'ancient civilisation', 'period of history', 'former country', 'historical country', 'archaeological site', 'empire', 'bronze age', 'historische epoche', 'historischer staat', 'période historique', 'periodo histórico', 'periodo storico', 'історичний період', 'исторический период'],
  machines: ['airliner', 'aircraft', 'locomotive', 'steam engine', 'machine', 'robot', 'high-speed train', 'type of engine', 'flugzeug', 'verkehrsflugzeug', 'avion de ligne', 'avión', 'aereo'],
  maths: ['branch of mathematics', 'mathematical', 'theorem', 'mathematics', 'natural number', 'prime number', 'teilgebiet der mathematik', 'mathematischer satz', 'branche des mathématiques', 'rama de las matemáticas', 'branca della matematica', 'розділ математики', 'раздел математики'],
  music: ['album by', 'song by', 'musical instrument', 'string instrument', 'music genre', 'genre of music', 'single by', 'wind instrument', 'musikinstrument', 'musikrichtung', 'instrument de musique', 'genre musical', 'instrumento musical', 'género musical', 'strumento musicale', 'genere musicale', 'музичний інструмент', 'музыкальный инструмент', 'instrument muzyczny'],
  nature: ['mountain in', 'river in', 'volcano', 'national park', 'mountain range', 'lake in', 'waterfall', 'desert in', 'berg in', 'fluss in', 'nationalpark', 'gebirge', 'montagne', 'rivière', 'montaña', 'río', 'montagna', 'fiume', 'гора', 'річка', 'река', 'rzeka', 'reka'],
  plants: ['species of plant', 'species of flowering plant', 'genus of flowering plants', 'genus of plants', 'species of tree', 'family of flowering plants', 'pflanzenart', 'pflanzengattung', 'espèce de plantes', 'especie de planta', 'specie di pianta', 'вид рослин', 'вид растений', 'gatunek rośliny'],
  science: ['chemical element', 'branch of physics', 'physical quantity', 'physical phenomenon', 'physical theory', 'chemical compound', 'branch of science', 'natural science', 'particle', 'chemisches element', 'teilgebiet der physik', 'élément chimique', 'elemento químico', 'elemento chimico', 'хімічний елемент', 'химический элемент', 'pierwiastek chemiczny', 'kemijski element'],
  sea: ['ocean', 'sea in', 'marginal sea', 'coral reef', 'body of water', 'ozean', 'meer', 'océan', 'océano', 'oceano', 'океан', 'море'],
  space: ['planet', 'dwarf planet', 'galaxy', 'moon of', 'natural satellite', 'constellation', 'spacecraft', 'space telescope', 'star in', 'comet', 'asteroid', 'space probe', 'planet from the sun', 'sternbild', 'raumsonde', 'zwergplanet', 'galaxie', 'planète', 'constellation', 'planeta', 'constelación', 'pianeta', 'costellazione', 'планета', "сузір'я", 'созвездие'],
  sport: ['team sport', 'ball game', 'type of sport', 'sport', 'combat sport', 'racket sport', 'winter sport', 'mannschaftssport', 'sportart', "sport d'équipe", 'deporte de equipo', 'sport di squadra', 'командний вид спорту', 'командный вид спорта'],
  weather: ['weather phenomenon', 'meteorological', 'type of cloud', 'form of precipitation', 'tropical cyclone', 'wetterphänomen', 'phénomène météorologique', 'fenómeno meteorológico', 'fenomeno meteorologico', 'атмосферне явище', 'атмосферное явление'],
};
// Somebody's life or work in the description: the article is about a person, or about people. Then it says nothing.
const PERSON = /\p{N}{3,4}\s*[-–—]\s*(\p{N}{3,4}|present)|(?<![\p{L}])(born|died|née|geboren|gestorben|né|née|nacido|nato|nata|род|нар|people|person|family name|surname|given name|name|actor|actress|singer|musician|rapper|composer|songwriter|band|duo|artist|painter|sculptor|photographer|writer|author|poet|novelist|journalist|player|footballer|coach|athlete|driver|racer|boxer|wrestler|cyclist|swimmer|scientist|physicist|chemist|mathematician|astronomer|biologist|engineer|programmer|inventor|businessman|businesswoman|businessperson|entrepreneur|founder|politician|king|queen|emperor|empress|prince|princess|monarch|ruler|pharaoh|explorer|astronaut|cosmonaut|model|youtuber|streamer|chef|architect|director|producer|comedian|presenter|character|sänger|sängerin|schauspieler|schauspielerin|spieler|spielerin|politiker|politikerin|maler|dichter|schriftsteller|physiker|könig|kaiser|chanteur|chanteuse|acteur|actrice|joueur|joueuse|peintre|écrivain|roi|reine|cantante|actriz|jugador|jugadora|futbolista|pintor|escritor|rey|reina|attore|attrice|calciatore|pittore|scrittore|re|regina|співак|співачка|актор|акторка|футболіст|письменник|художник|поет|певец|певица|актёр|актриса|футболист|писатель|поэт|piosenkarz|aktor|aktorka|piłkarz|pisarz|malarz|król|pevec|igralec|pisatelj)(?![\p{L}])/iu;
// A word that begins with one of these means: say nothing. One of three letters or fewer has to be the whole word, and so has one with a $ ("war" and "wars", not "Warsaw").
// It is broad on purpose: a wrong "nothing" costs one count.
// English, German, French, Spanish, Italian, Portuguese, Polish, Ukrainian, Russian, Slovenian, Dutch, Turkish, Arabic, Hindi.
const HOLD = `health medic disease illness cancer tumor tumour diabet depress anxi suicid abort pregnan hiv aids therap symptom diagnos doctor hospital clinic pharma drug addict alcohol mental autis adhd dement alzheim surg vaccin virus infect painful painkill dead death died dying
 krank krebs arzt ärzt gesund schwanger maladie santé médec enceinte grossesse enferm salud embaraz malatt salute gravidanz doença saúde grávid chorob zdrow ciąż хвороб здоров вагітн рак болезн беремен депрес тревож психоз депресс bolez zdrav noseč ziekte gezond zwanger hastal sağlık hamile سرطان مرض حامل कैंसर बीमारी गर्भ
 relig church mosque synagog islam muslim christ jesus bibl quran koran jewish judai hindu buddh atheis kirche glaube église iglesia chiesa igreja kości церк ісус ислам бог cerk kerk cami دين مسجد كنيسة धर्म मंदिर
 politic elect president parliament democrat republican trump biden putin zelensk nazi fascis communis war wars$ warfare krieg guerre guerra wojn війн войн vojn oorlog savaş military army weapon gun guns politik wahl élection eleccion elezion wybor вибор выбор volit حرب انتخاب युद्ध चुनाव
 sex sexual sexy porn nude naked erot escort hentai fetish nackt sexe sexo sesso seks секс порн سكس إباح सेक्स पोर्न gay lesb transg transsex queer lgbt homosex
 kill murder rape terror tortur abuse violen massacr genocid bomb mord töt meurtr tuer asesin matar omicid uccid zabij вбив убий umor moord öldür قتل हत्या racis racist hate slur nazi
 casino gambl betting poker lottery debt bankrupt loan divorc lawyer arrest prison crime police immigra asylum refugee visa salary schuld dette deuda debit dług борг долг dolg`.split(/\s+/).filter(Boolean);
const isHeld = (word) => HOLD.some((h) => (h.length > 3 && !h.endsWith('$') ? word.startsWith(h) : word === h.replace('$', '')));
export const TOPICS = Object.keys(KINDS);
const spaced = (s) => ` ${String(s ?? '').normalize('NFC').toLowerCase().replace(/[^\p{L}\p{M}\p{N}'-]+/gu, ' ').trim()} `;
const RULES = Object.entries(KINDS).flatMap(([topic, list]) => list.map((k) => ({ topic, text: spaced(k) })));

/** "animals", or '' for nothing. The longest phrase that fits decides: "video game console" is a computer and not a game. */
export function topicOf({ title, description } = {}) {
  const about = spaced(description);
  if (!about.trim() || about.length > 160 || PERSON.test(String(description).normalize('NFC')) || PERSON.test(about)) return '';
  if (`${spaced(title)}${about}`.split(' ').some((w) => w && isHeld(w))) return '';
  let best = null, isDraw = false;
  for (const r of RULES) {
    if (!about.includes(r.text)) continue;
    if (!best || r.text.length > best.text.length) { best = r; isDraw = false; } else if (r.text.length === best.text.length && r.topic !== best.topic) isDraw = true;
  }
  return best && !isDraw ? best.topic : '';
}

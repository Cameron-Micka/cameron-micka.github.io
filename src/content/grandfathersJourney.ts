export const journeyTitle = 'A journey around the world 100 years ago';

type Stop = readonly [seconds: number, place: string, note: string];

export type JourneyChapter = {
  id: string;
  routeLeg: 1 | 2 | 3 | 4;
  title: string;
  dates: string;
  stops: readonly Stop[];
};

export function journeyFilmUrl(seconds: number) {
  return `https://www.youtube.com/watch?v=zWJHcw3xUT8&t=${seconds}s`;
}

export function filmTimestamp(seconds: number) {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor(seconds / 60) % 60;
  const remaining = String(seconds % 60).padStart(2, '0');
  return hours
    ? `${hours}:${String(minutes).padStart(2, '0')}:${remaining}`
    : `${minutes}:${remaining}`;
}

export const journeyStills = [
  {
    seconds: 451,
    image: 'passport-photo',
    title: 'The family passport photograph',
    alt: 'A family portrait beside a handwritten label on a film title card.',
    caption: 'The card that introduces the travelers before the ship sets out.',
  },
  {
    seconds: 467,
    image: 'shipboard-pool',
    title: 'The shipboard swimming tank',
    alt: 'Children gathered at the edge of a swimming tank aboard the ship.',
    caption: 'One way to pass the time on the voyage south from San Francisco.',
  },
  {
    seconds: 1678,
    image: 'venice-canal',
    title: 'Venice from a gondola',
    alt: 'A low stone footbridge spans a narrow canal between Venetian buildings.',
    caption:
      'A small canal bridge just before the film reaches the Bridge of Sighs.',
  },
  {
    seconds: 3184,
    image: 'fez-gate',
    title: 'A city gate in Fez',
    alt: 'People gather beneath a tall horseshoe arch in a gate at Fez.',
    caption:
      'The camera follows the street from an arched gate into the old city.',
  },
  {
    seconds: 3820,
    image: 'villeneuve-regatta',
    title: 'The Villeneuve regatta',
    alt: 'A crew rows a long, narrow boat across the lake.',
    caption: 'One of the crews on Lake Geneva during the June regatta.',
  },
  {
    seconds: 4899,
    image: 'great-sphinx',
    title: 'The Great Sphinx of Giza',
    alt: 'Camels in the foreground below the weathered stone face and body of the Sphinx.',
    caption: 'A low view of the Sphinx from the family’s visit to Giza.',
  },
  {
    seconds: 5243,
    image: 'taj-mahal',
    title: 'The Taj Mahal',
    alt: 'The domed mausoleum stands at the end of a long reflecting pool.',
    caption: 'The camera looks straight down the reflecting pool at Agra.',
  },
  {
    seconds: 5733,
    image: 'pacific-crossing',
    title: 'On deck in the Pacific',
    alt: 'Passengers stand talking on deck beside the rail and rigging.',
    caption:
      'From the sequence whose title card names Douglas Fairbanks and Charles on the voyage home.',
  },
];

export const journeyChapters: readonly JourneyChapter[] = [
  {
    id: 'to-genoa',
    routeLeg: 1,
    title: 'San Francisco to Genoa',
    dates: 'January 17 to March 6, 1928 (opening reel)',
    stops: [
      [
        445,
        'San Francisco, California',
        'The family passport photograph gives way to the ship. On deck there is a swimming tank, a flying fish for Charles to spot, and a boxing match for John.',
      ],
      [
        495,
        'Acajutla, El Salvador',
        'They go ashore by tender. A train is bound for the capital, and sacks of coffee are hauled out to the ship.',
      ],
      [
        601,
        'La Libertad and San Salvador, El Salvador',
        'From the next port they go by car to the capital, where the film records street scenes.',
      ],
      [
        710,
        'Panama Canal',
        'After a quarantine inspection, the ship passes through Miraflores and Pedro Miguel, the Culebra Cut, Gatun Lake and the Gatun Locks. The family films the S.S. California on its first voyage in the opposite direction.',
      ],
      [
        960,
        'Colón, Panama',
        'The Washington Hotel and the abandoned French canal appear before the ship heads across the Caribbean.',
      ],
      [
        1033,
        'Santa Cruz de Tenerife, Canary Islands',
        'Their first landfall after the Atlantic crossing. They go ashore at Santa Cruz.',
      ],
      [
        1112,
        'Las Palmas, Gran Canaria',
        'The second Canary Islands stop. Bananas get their own farewell shot before the voyage continues.',
      ],
      [
        1186,
        'Marseille, France',
        'The first mainland European stop brings poor weather for filming and a view of the Château d’If, the island fortress in The Count of Monte Cristo.',
      ],
      [
        1249,
        'Genoa, Italy',
        'The first sea voyage ends here. The camera takes in the Staglieno cemetery, the house associated with Columbus, and the old city gates.',
      ],
    ],
  },
  {
    id: 'italy-and-the-alps',
    routeLeg: 2,
    title: 'The Riviera, Italy, and the Simplon Tunnel',
    dates: 'March to April 4, 1928 (March dates estimated)',
    stops: [
      [
        1337,
        'Monte Carlo, Monaco, and Nice, France',
        'The casino and the view from the Grande Corniche precede footage of Roman ruins in Nice.',
      ],
      [1372, 'Rapallo, Italy', 'Views of the town and the Italian Riviera.'],
      [1401, 'Pisa, Italy', 'The Arno, the cathedral, and the Leaning Tower.'],
      [
        1428,
        'Mount Vesuvius, Italy',
        'They see the volcano from the train, then go up by funicular.',
      ],
      [
        1462,
        'Rome and Genzano di Roma, Italy',
        'The zoo, a water clock, the Victor Emmanuel monument, and ruins in Rome, followed by Genzano on Lake Nemi.',
      ],
      [
        1657,
        'Florence, Italy',
        'The railway journey north leads to the Ponte Vecchio.',
      ],
      [
        1669,
        'Venice, Italy',
        'A gondola ride takes the camera under the Bridge of Sighs; the Rialto Bridge appears next.',
      ],
      [
        1713,
        'Milan, Italy',
        'The cathedral is the last city landmark before the train climbs into the Alps.',
      ],
      [
        1753,
        'Domodossola and the Simplon Tunnel',
        'The family crosses from Italy to Switzerland by rail.',
      ],
      [
        1768,
        'Brig and Lausanne, Switzerland',
        'An April 4 card records a snowball fight at Brig. The train follows the upper Rhône valley; in Lausanne, Charles is filmed saying goodbye at the hotel.',
      ],
    ],
  },
  {
    id: 'spring-in-europe',
    routeLeg: 2,
    title: 'France, Belgium, England, and the Rhine',
    dates: 'Spring to June 1928 (estimated)',
    stops: [
      [
        1796,
        'Paris and Versailles, France',
        'The Eiffel Tower, the Madeleine, and the fountains of Versailles. The palace card recalls the signing of the peace treaty after World War I.',
      ],
      [
        1903,
        'Blois and the Loire Valley, France',
        'The family stays as guests at a château near Blois, then films nearby ruins and the Château de Blois.',
      ],
      [
        1977,
        'Brussels, Belgium',
        'The Tomb of the Unknown Soldier, a site associated with Edith Cavell, and Belgian troops.',
      ],
      [
        2005,
        'Waterloo, Belgium',
        'The camera follows the battlefield story through Hougoumont farm and the sunken road.',
      ],
      [
        2032,
        'Dover and London, England',
        'After Dover’s harbor and castle come Westminster Bridge, Parliament, the Tower of London, and the royal guards.',
      ],
      [
        2145,
        'Hertford, England',
        'They trace a family connection to the home of Ann Pullen Provost and film a relative outside the house.',
      ],
      [
        2172,
        'Rochester and Canterbury, England',
        'Rochester’s Norman castle and an inn linked to Dickens, then Canterbury Cathedral.',
      ],
      [
        2231,
        'Ascot, England',
        'Gold Cup Day, with the royal party identified in the crowd. Likely June 21, the date of the 1928 race.',
      ],
      [
        2279,
        'Volendam and Marken, Netherlands',
        'Two villages on the former Zuiderzee, with Marken still an island at the time.',
      ],
      [
        2360,
        'Cologne and the Rhine, Germany',
        'The cathedral and Hohenzollern Bridge, followed by a June boat ride up the Rhine.',
      ],
    ],
  },
  {
    id: 'swiss-base',
    routeLeg: 2,
    title: 'A base in Switzerland',
    dates: 'Summer to autumn 1928 (partly estimated)',
    stops: [
      [
        2457,
        'Lausanne, Switzerland',
        'The family returns to Lausanne. The film identifies Mont Joli as Nancy and John’s school.',
      ],
      [
        2501,
        'Mont Blanc area, France',
        'A cog railway and views of the Mer de Glace and the Bossons Glacier.',
      ],
      [
        2557,
        'Ouchy, Lausanne',
        'They celebrate Jane’s birthday by the lake on July 25.',
      ],
      [
        2599,
        'Geneva, Switzerland',
        'A card notes the League of Nations is in session in 1928, possibly the September Assembly. The Reformation Wall also appears.',
      ],
      [
        2672,
        'Chillon, Montreux, and Caux, Switzerland',
        'Chillon Castle, then two views of Montreux: from Caux above town and from Lake Geneva below.',
      ],
      [
        2724,
        'Jungfraujoch and the Aletsch Glacier, Switzerland',
        'They go up to the glacier by mountain railway.',
      ],
      [
        2788,
        'Interlaken and Thun, Switzerland',
        'A lake steamer takes them across Lake Thun.',
      ],
      [
        2819,
        'Bern and Lausanne, Switzerland',
        'Views of Bern are followed by Nancy’s birthday at Mont Joli, with pigeon feeding and games.',
      ],
      [
        2885,
        'Great St Bernard Pass',
        'The hospice and its dogs stand out on the Swiss–Italian frontier.',
      ],
      [
        2925,
        'Vichy and Lyon, France',
        'The springs at Vichy and a statue of Louis XIV in Lyon.',
      ],
      [
        2972,
        'Fribourg, Switzerland',
        'The film returns to Switzerland for street and river views of Fribourg.',
      ],
    ],
  },
  {
    id: 'morocco-and-spain',
    routeLeg: 2,
    title: 'Southern France, Morocco, and Spain',
    dates: 'Between the 1928 Swiss reels and Christmas (estimated)',
    stops: [
      [
        3067,
        'Avignon and Villeneuve-lès-Avignon, France',
        'The Palace of the Popes, the cardinals’ residences, and the remains of the medieval bridge over the Rhône.',
      ],
      [
        3097,
        'Nîmes and the Pont du Gard, France',
        'The Roman arena is still in use, and the aqueduct is filmed from below.',
      ],
      [3143, 'Carcassonne, France', 'The walls of the fortified old city.'],
      [
        3168,
        'Fez, Morocco',
        'City gates, narrow streets and two large water wheels. A later card shows the platform of a Moroccan railway station.',
      ],
      [
        3268,
        'Meknes and Volubilis, Morocco',
        'A military escort at the railway station, street and washing-pool scenes, and excavations at the Roman site of Volubilis.',
      ],
      [
        3356,
        'Tangier, Morocco',
        'The camera records the market and the procession of people passing the family’s hotel.',
      ],
      [
        3398,
        'Gibraltar',
        'The Rock as seen from the north, between the Tangier and Spanish scenes. It is not clear whether they went ashore there.',
      ],
      [
        3412,
        'Granada, Spain',
        'The Alhambra above the city and the fountains of the Generalife.',
      ],
      [
        3443,
        'Madrid, Spain',
        'The changing of the guard in the Royal Palace courtyard.',
      ],
      [
        3480,
        'Barcelona, Spain',
        'Traffic in Plaça de Catalunya, including teams of horses hitched in tandem.',
      ],
    ],
  },
  {
    id: 'winter-and-regattas',
    routeLeg: 2,
    title: 'A Swiss Christmas, Vienna, and the lake regattas',
    dates: 'Christmas 1928 to summer 1929 (partly estimated)',
    stops: [
      [
        3508,
        'Lausanne, Switzerland',
        'Back in town, a shot of the same tree in summer and winter marks the change of season.',
      ],
      [
        3537,
        'Mürren, Switzerland',
        'Christmas skating and skiing beneath the snowy Jungfrau.',
      ],
      [
        3590,
        'Vienna, Austria',
        'A parade on New Year’s Day, January 1, 1929, an exact date on the card.',
      ],
      [
        3606,
        'Berlin, Potsdam, and Nuremberg, Germany',
        'Imperial landmarks in Berlin, the Royal Palace at Potsdam on a wintry day, and medieval streets in Nuremberg.',
      ],
      [
        3680,
        'Baden and Lausanne, Switzerland',
        'The film returns to Lausanne, with a look at the old and new bridges in Baden and the vineyards around Lake Geneva.',
      ],
      [
        3742,
        'Lake Geneva and Villeneuve, Switzerland',
        'The Lycée Jaccard, identified as Charles’s school, is filmed from a steamer. A June ride takes them to the Villeneuve regatta, where one boat overturns.',
      ],
      [
        3849,
        'Gruyères, Switzerland',
        'A visit to the town known for its cheese.',
      ],
      [
        3892,
        'Vevey, Switzerland',
        'At another regatta, Charles’s crew wins first-prize medals.',
      ],
    ],
  },
  {
    id: 'alps-and-battlefields',
    routeLeg: 2,
    title: 'Alpine railways and the battlefields of France',
    dates: 'Likely summer 1929, before the August footage in Brittany',
    stops: [
      [
        3916,
        'Annecy and the Mont Blanc area, France',
        'The château from a lake steamer, then Mont Blanc from a train and an aerial railway.',
      ],
      [3986, 'Zermatt, Switzerland', 'Dairy work and the Matterhorn.'],
      [
        4014,
        'Lucerne, Switzerland',
        'The Chapel Bridge, Water Tower, and Lion Monument.',
      ],
      [
        4044,
        'Gotthard Tunnel and Lake Lugano, Switzerland',
        'The railway goes beneath the Gotthard before reaching the lake.',
      ],
      [4068, 'Como, Italy', 'The memorial to Alessandro Volta.'],
      [
        4078,
        'St. Moritz, Chur, and Arosa, Switzerland',
        'Alpine resort scenes and a railway bridge on the line to Arosa.',
      ],
      [
        4101,
        'Gotthard and Furka passes, Switzerland',
        'The Devil’s Bridge and the Rhône Glacier. The film later shows the Rhine Falls.',
      ],
      [
        4185,
        'Nancy, France',
        'Nancy poses at the gilded gates in the city that shares her name.',
      ],
      [
        4209,
        'Verdun, Fort de Vaux, and Douaumont, France',
        'Barbed wire still visible in the landscape, then the forts and a French military cemetery.',
      ],
      [
        4247,
        'Reims, Mont Cornillet, and Château-Thierry, France',
        'Cathedral restoration, trenches and tanks, and an American-built bridge over the Marne.',
      ],
      [
        4306,
        'Paris and day trips, France',
        'The Opéra, Café de la Paix, Marie Antoinette’s mill at Versailles, Fontainebleau, and the Lafayette Escadrille memorial.',
      ],
    ],
  },
  {
    id: 'brittany-and-england',
    routeLeg: 2,
    title: 'Brittany and a second visit to England',
    dates: 'August to September 1929',
    stops: [
      [
        4390,
        'La Baule, France',
        'The card gives the family two weeks on the beach.',
      ],
      [
        4407,
        'Vannes, Carnac, and Guéhenno, France',
        'Overhanging houses in Vannes, the megaliths of Carnac, and the churchyard in Guéhenno.',
      ],
      [
        4457,
        'Josselin, France',
        'An Assumption Day procession fixes this stop to August 15.',
      ],
      [
        4477,
        'Quimper, France',
        'A fair and livestock market, local hats, and a farmer threshing oats.',
      ],
      [
        4606,
        'London, England',
        'The September card introduces the changing of the guard at Buckingham Palace.',
      ],
      [
        4642,
        'Stratford-upon-Avon and Warwick, England',
        'Anne Hathaway’s cottage, then a working watermill at Guy’s Cliffe. The film returns to Trafalgar Square for a farewell to London.',
      ],
    ],
  },
  {
    id: 'black-sea-to-suez',
    routeLeg: 3,
    title: 'Across Europe to the Black Sea and Egypt',
    dates: 'Autumn 1929 (estimated from the September and Christmas cards)',
    stops: [
      [
        4688,
        'The Hague, Netherlands',
        'Queen Wilhelmina’s palace is the first named stop in the rail section that heads across Europe.',
      ],
      [
        4701,
        'The Rhine, Germany',
        'Another ride up the Rhine; the card does not name the river stops.',
      ],
      [
        4718,
        'Vienna, Austria',
        'They visit the former imperial palace on this second passage through Vienna.',
      ],
      [
        4747,
        'Bucharest, Romania',
        'A Sunday parade. The film next picks up on the Black Sea, without naming the port where they boarded.',
      ],
      [
        4761,
        'Istanbul (Constantinople), Turkey',
        'The ship comes down the Bosphorus from the Black Sea, past the former sultan’s palace and the old city.',
      ],
      [
        4803,
        'İzmir (Smyrna), Turkey',
        'A horse-drawn streetcar appears at the next port.',
      ],
      [
        4815,
        'Athens, Greece',
        'The Acropolis and Parthenon, then the Temple of Olympian Zeus.',
      ],
      [4838, 'Alexandria, Egypt', 'The harbor and the king’s palace.'],
      [
        4856,
        'Cairo, Giza, and Memphis, Egypt',
        'Cairo street traffic, the pyramids and Sphinx at Giza, fields along the Nile, and the site of ancient Memphis.',
      ],
      [
        4948,
        'Port Said and the Suez Canal, Egypt',
        'A card names the passage from Port Said through the canal toward Colombo. The next views are of the Red Sea and Indian Ocean.',
      ],
    ],
  },
  {
    id: 'indian-ocean-and-asia',
    routeLeg: 3,
    title: 'Sri Lanka, India, and the ports of East Asia',
    dates: 'Late 1929 (estimated)',
    stops: [
      [
        4998,
        'Colombo and Mount Lavinia, Sri Lanka (then Ceylon)',
        'They see Colombo by rickshaw and take tea among the palms at Mount Lavinia.',
      ],
      [
        5085,
        'Chennai (Madras), India',
        'The first named stop of what the film calls 3,200 miles through India. The camera lingers on street traffic and bullock carts.',
      ],
      [
        5166,
        'Delhi, India',
        'The Pearl Mosque and Jama Masjid, alongside camel transport and a military supply train pulled by bullocks.',
      ],
      [
        5226,
        'Agra and Fatehpur Sikri, India',
        'The Taj Mahal, irrigation using water skins, and the former Mughal capital of Fatehpur Sikri.',
      ],
      [
        5420,
        'Kolkata (Calcutta), India',
        'A rhinoceros at the zoo, then the ship follows the Hooghly River toward Burma.',
      ],
      [
        5454,
        'Yangon (Rangoon), Myanmar (then Burma)',
        'An elephant works in a timber yard and sampans ply the Rangoon River.',
      ],
      [
        5518,
        'Penang, Malaysia (then British Malaya)',
        'Covered bullock carts mark the stop in Penang.',
      ],
      [
        5529,
        'Singapore',
        'Soldiers, river traffic, and wild monkeys, followed by heavy seas and a lifeboat drill on the way to Hong Kong.',
      ],
      [
        5606,
        'Hong Kong',
        'The harbor, approached past fishing junks off the South China coast.',
      ],
      [
        5627,
        'Shanghai, China',
        'Houseboats and busy river traffic, a funeral procession, and wheelbarrows in the streets.',
      ],
      [
        5671,
        'Seto Inland Sea and Kobe, Japan',
        'The ship passes through the Inland Sea. After Kobe, the family films rice fields and tea gardens from the train.',
      ],
    ],
  },
  {
    id: 'back-across-the-pacific',
    routeLeg: 4,
    title: 'Two Christmases and the way home',
    dates: 'December 1929 to around New Year 1930',
    stops: [
      [
        5720,
        'Yokohama, Japan, and the Pacific crossing',
        'An eastbound crossing of the date line lets them have Christmas twice. The card naming Douglas Fairbanks on board helps identify the ship as likely the Asama Maru, which left Japan December 21, 1929.',
      ],
      [
        5744,
        'Honolulu, Hawaiʻi',
        'Diving boys, Waikīkī Beach, and Diamond Head. In the next sequence Jane Burkett appears with Mary Pickford.',
      ],
      [
        5825,
        'San Francisco, California',
        'The shoreline comes into view. The closing card confirms they are home in San Francisco, nearly two years after leaving. The exact arrival day is not given.',
      ],
    ],
  },
];

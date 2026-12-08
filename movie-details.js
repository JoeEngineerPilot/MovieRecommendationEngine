// Ratings and U.S. at-home availability snapshot, December 2, 2026. Second-deck additions checked December 7, 2026.
// Streaming release dates are sourced from Rotten Tomatoes. Use null for an IMDb title with no rating yet.
// Availability sources: Rotten Tomatoes Where to Watch, JustWatch US, and Fandango at Home.
const movieDetails = {
  "28-years-later-the-bone-temple": {
    "year": 2026,
    "releaseDate": "2026-01-16",
    "director": "Nia DaCosta",
    "imdbId": "tt32141377",
    "imdb": "7.2",
    "rtSlug": "28_years_later_the_bone_temple",
    "rt": 91,
    "description": "In a devastated Britain, a doctor’s work with the infected takes an unexpected turn as a young survivor falls in with a violent cult.",
    "atHome": "Netflix (subscription)",
    "streamingDate": "2026-02-17",
    "atHomeProviders": [
      "Netflix"
    ]
  },
  "backrooms": {
    "year": 2026,
    "releaseDate": "2026-05-29",
    "director": "Kane Parsons",
    "imdbId": "tt26657236",
    "imdb": "6.7",
    "rtSlug": "backrooms",
    "rt": 85,
    "description": "An ordinary furniture showroom hides an opening into a labyrinth of uncanny rooms.",
    "atHome": "HBO Max (subscription)",
    "streamingDate": "2026-07-14",
    "atHomeProviders": [
      "HBO Max"
    ],
    "theatricalReleaseDate": "2026-05-29"
  },
  "cold-storage-2026": {
    "year": 2026,
    "releaseDate": "2026-02-13",
    "director": "Jonny Campbell",
    "imdbId": "tt8879928",
    "imdb": "6.0",
    "rtSlug": "cold_storage_2026",
    "rt": 80,
    "description": "Two storage facility employees face a rapidly spreading fungus that escapes from an old military site beneath their workplace.",
    "atHome": "Rent or buy on Fandango at Home",
    "streamingDate": "2026-03-06",
    "atHomeProviders": [
      "Fandango at Home"
    ]
  },
  "disclosure-day": {
    "year": 2026,
    "releaseDate": "2026-06-12",
    "director": "Steven Spielberg",
    "imdbId": "tt15047880",
    "imdb": "6.4",
    "rtSlug": "disclosure_day",
    "rt": 79,
    "description": "A meteorologist and a whistleblower are drawn into an attempt to reveal evidence of extraterrestrial life.",
    "atHome": "Peacock (subscription)",
    "streamingDate": "2026-07-21",
    "atHomeProviders": [
      "Peacock"
    ],
    "theatricalReleaseDate": "2026-06-12"
  },
  "finding-emily": {
    "year": 2026,
    "releaseDate": "2026-08-28",
    "director": "Alicia MacDonald",
    "imdbId": "tt32499466",
    "imdb": "6.9",
    "rtSlug": "finding_emily",
    "rt": 90,
    "description": "A musician looking for a woman whose number he copied wrong enlists a psychology student and sets off a campus-wide search.",
    "atHome": "Peacock (subscription)",
    "streamingDate": "2026-09-15",
    "atHomeProviders": [
      "Peacock"
    ],
    "theatricalReleaseDate": "2026-08-28"
  },
  "forgotten-island": {
    "year": 2026,
    "releaseDate": "2026-06-24",
    "director": "Joel Crawford, Januel P. Mercado",
    "imdbId": "tt36583977",
    "imdb": "7.4",
    "rtSlug": "forgotten_island",
    "rt": 93,
    "description": "Two friends stumble into a realm of Filipino folklore and risk losing their memories of one another.",
    "atHome": "Rent or buy on Prime Video",
    "streamingDate": "2026-10-27",
    "atHomeProviders": [
      "Prime Video"
    ],
    "theatricalReleaseDate": "2026-09-25"
  },
  "hoppers": {
    "year": 2026,
    "releaseDate": "2026-03-06",
    "director": "Daniel Chong",
    "imdbId": "tt26443616",
    "imdb": "7.2",
    "rtSlug": "hoppers",
    "rt": 94,
    "description": "An animal lover enters the world of local wildlife through a robotic beaver and discovers an unexpected community.",
    "atHome": "Disney+ (subscription)",
    "streamingDate": "2026-04-28",
    "atHomeProviders": [
      "Disney+"
    ]
  },
  "making-marie-antoinette": {
    "year": 2026,
    "releaseDate": "2026-09-05",
    "director": "Eleanor Coppola",
    "imdbId": "tt43656794",
    "imdb": "7.1",
    "rtSlug": "making_marie_antoinette",
    "rt": 100,
    "description": "Eleanor Coppola documents the work behind Sofia Coppola’s period film, tracing how a lavish production comes together.",
    "atHome": "MUBI (subscription)",
    "streamingDate": "2026-11-06",
    "atHomeProviders": [
      "MUBI"
    ],
    "theatricalReleaseDate": "2026-10-23"
  },
  "mercy-2026": {
    "year": 2026,
    "releaseDate": "2026-01-23",
    "director": "Timur Bekmambetov",
    "imdbId": "tt31050594",
    "imdb": "6.2",
    "rtSlug": "mercy_2026",
    "rt": 24,
    "description": "A detective accused of murdering his wife has to prove his innocence before an AI judge runs out the clock.",
    "atHome": "Prime Video (subscription)",
    "streamingDate": "2026-02-17",
    "atHomeProviders": [
      "Prime Video"
    ]
  },
  "michael": {
    "year": 2026,
    "releaseDate": "2026-04-24",
    "director": "Antoine Fuqua",
    "imdbId": "tt11378946",
    "imdb": "7.3",
    "rtSlug": "michael",
    "rt": 38,
    "description": "Michael Jackson rises from performing with his brothers to becoming an international pop star.",
    "atHome": "Starz (subscription)",
    "streamingDate": "2026-06-09",
    "atHomeProviders": [
      "Starz"
    ]
  },
  "minions-and-monsters": {
    "year": 2026,
    "releaseDate": "2026-07-01",
    "director": "Pierre Coffin",
    "imdbId": "tt32890033",
    "imdb": "6.3",
    "rtSlug": "minions_and_monsters",
    "rt": 89,
    "description": "The Minions head to early Hollywood, where making a monster movie leads them to actual monsters.",
    "atHome": "Peacock (subscription)",
    "streamingDate": "2026-08-11",
    "atHomeProviders": [
      "Peacock"
    ],
    "theatricalReleaseDate": "2026-07-01"
  },
  "mother-mary": {
    "year": 2026,
    "releaseDate": "2026-04-17",
    "director": "David Lowery",
    "imdbId": "tt27200708",
    "imdb": "5.4",
    "rtSlug": "mother_mary",
    "rt": 69,
    "description": "A pop star reunites with her former costume designer ahead of a comeback, forcing both to confront their shared past.",
    "atHome": "HBO Max (subscription)",
    "streamingDate": "2026-05-19",
    "atHomeProviders": [
      "HBO Max"
    ]
  },
  "project-hail-mary": {
    "year": 2026,
    "releaseDate": "2026-03-20",
    "director": "Phil Lord, Christopher Miller",
    "imdbId": "tt12042730",
    "imdb": "8.2",
    "rtSlug": "project_hail_mary",
    "rt": 95,
    "description": "A science teacher wakes alone on a spacecraft and must piece together a mission to save Earth.",
    "atHome": "Prime Video, MGM+ (subscription)",
    "streamingDate": "2026-05-12",
    "atHomeProviders": [
      "Prime Video",
      "MGM+"
    ]
  },
  "ready-or-not-2-here-i-come": {
    "year": 2026,
    "releaseDate": "2026-03-13",
    "director": "Matt Bettinelli-Olpin, Tyler Gillett",
    "imdbId": "tt33978029",
    "imdb": "6.5",
    "rtSlug": "ready_or_not_2_here_i_come",
    "rt": 75,
    "description": "Grace and her sister are hunted by wealthy families competing for control of a secret council.",
    "atHome": "Disney+, Hulu (subscription)",
    "streamingDate": "2026-05-05",
    "atHomeProviders": [
      "Disney+",
      "Hulu"
    ]
  },
  "send-help": {
    "year": 2026,
    "releaseDate": "2026-01-30",
    "director": "Sam Raimi",
    "imdbId": "tt8036976",
    "imdb": "6.7",
    "rtSlug": "send_help",
    "rt": 92,
    "description": "A worker and her boss survive a plane crash and find their office power struggle following them onto a deserted island.",
    "atHome": "Disney+, Hulu (subscription)",
    "streamingDate": "2026-03-24",
    "atHomeProviders": [
      "Disney+",
      "Hulu"
    ]
  },
  "the-bride-2026": {
    "year": 2026,
    "releaseDate": "2026-03-06",
    "director": "Maggie Gyllenhaal",
    "imdbId": "tt30851137",
    "imdb": "5.6",
    "rtSlug": "the_bride_2026",
    "rt": 57,
    "description": "In 1930s Chicago, Frankenstein’s monster asks a scientist to bring a murdered woman back to life.",
    "atHome": "Prime Video, HBO Max (subscription)",
    "streamingDate": "2026-04-07",
    "atHomeProviders": [
      "Prime Video",
      "HBO Max"
    ]
  },
  "the-devil-wears-prada-2": {
    "year": 2026,
    "releaseDate": "2026-05-01",
    "director": "David Frankel",
    "imdbId": "tt33612209",
    "imdb": "6.3",
    "rtSlug": "the_devil_wears_prada_2",
    "rt": 78,
    "description": "Miranda Priestly faces a changing magazine business and must contend with a former assistant who now holds influence in luxury fashion.",
    "atHome": "Disney+, Hulu (subscription)",
    "streamingDate": "2026-06-30",
    "atHomeProviders": [
      "Disney+",
      "Hulu"
    ]
  },
  "the-odyssey-2026": {
    "year": 2026,
    "releaseDate": "2026-07-17",
    "director": "Christopher Nolan",
    "imdbId": "tt33764258",
    "imdb": "8.3",
    "rtSlug": "the_odyssey_2026",
    "rt": 94,
    "description": "After the Trojan War, Odysseus faces monsters and hostile waters on a years-long journey home.",
    "atHome": "Buy on Prime Video",
    "streamingDate": "2026-11-17",
    "atHomeProviders": [
      "Prime Video"
    ],
    "theatricalReleaseDate": "2026-07-17"
  },
  "the-super-mario-galaxy-movie": {
    "year": 2026,
    "releaseDate": "2026-04-01",
    "director": "Aaron Horvath, Michael Jelenic",
    "imdbId": "tt28650488",
    "imdb": "6.2",
    "rtSlug": "the_super_mario_galaxy_movie",
    "rt": 42,
    "description": "Mario and Luigi take their adventures into space, where new allies and old enemies await.",
    "atHome": "Netflix, Peacock (subscription)",
    "streamingDate": "2026-05-19",
    "atHomeProviders": [
      "Netflix",
      "Peacock"
    ]
  },
  "the-weight-2026": {
    "year": 2026,
    "releaseDate": "2026-01-26",
    "director": "Padraic McKinley",
    "imdbId": "tt10794054",
    "imdb": "6.7",
    "rtSlug": "the_weight_2026",
    "rt": 93,
    "description": "A Depression-era prisoner agrees to move gold through the Oregon wilderness for a chance to see his daughter again.",
    "atHome": "Rent or buy on Prime Video",
    "streamingDate": "2026-10-20",
    "atHomeProviders": [
      "Prime Video"
    ],
    "theatricalReleaseDate": "2026-09-18"
  },
  "wuthering-heights-2026": {
    "year": 2026,
    "releaseDate": "2026-02-13",
    "director": "Emerald Fennell",
    "imdbId": "tt32897959",
    "imdb": "6.1",
    "rtSlug": "wuthering_heights_2026",
    "rt": 57,
    "description": "Catherine and Heathcliff’s intense bond turns destructive amid social pressure and thwarted ambitions on the Yorkshire moors.",
    "atHome": "Prime Video, HBO Max (subscription)",
    "streamingDate": "2026-03-31",
    "atHomeProviders": [
      "Prime Video",
      "HBO Max"
    ]
  },
  "goat-2026": {
    "year": 2026,
    "releaseDate": "2026-02-13",
    "director": "Tyree Dillihay",
    "imdbId": "tt27613895",
    "imdb": "6.6",
    "rtSlug": "goat_2026",
    "rt": 83,
    "description": "An undersized goat gets a shot at competing in a fast, full-contact sport dominated by much larger animals.",
    "atHome": "Netflix (subscription)",
    "streamingDate": "2026-03-24",
    "atHomeProviders": [
      "Netflix"
    ]
  },
  "avatar-fire-and-ash": {
    "year": 2025,
    "releaseDate": "2025-12-19",
    "director": "James Cameron",
    "imdbId": "tt1757678",
    "imdb": "7.2",
    "rtSlug": "avatar_fire_and_ash",
    "rt": 65,
    "description": "The Sully family faces a hostile Na’vi clan as conflict spreads across Pandora.",
    "atHome": "Disney+ (subscription)",
    "streamingDate": "2026-03-31",
    "atHomeProviders": [
      "Disney+"
    ]
  },
  "hamnet": {
    "year": 2025,
    "releaseDate": "2025-08-29",
    "director": "Chloé Zhao",
    "imdbId": "tt14905854",
    "imdb": "7.8",
    "rtSlug": "hamnet",
    "rt": 86,
    "description": "Agnes and William Shakespeare face a family tragedy that finds its way into his work.",
    "atHome": "Netflix (subscription)",
    "streamingDate": "2026-02-03",
    "atHomeProviders": [
      "Netflix"
    ]
  },
  "marty-supreme": {
    "year": 2025,
    "releaseDate": "2025-10-06",
    "director": "Josh Safdie",
    "imdbId": "tt32916440",
    "imdb": "7.5",
    "rtSlug": "marty_supreme",
    "rt": 93,
    "description": "A brash young table tennis player risks everything for a shot at international glory.",
    "atHome": "HBO Max (subscription)",
    "streamingDate": "2026-02-10",
    "atHomeProviders": [
      "HBO Max"
    ]
  },
  "nirvanna-the-band-the-show-the-movie": {
    "year": 2026,
    "releaseDate": "2026-02-13",
    "director": "Matt Johnson",
    "imdbId": "tt35522483",
    "imdb": "7.6",
    "rtSlug": "nirvanna_the_band_the_show_the_movie",
    "rt": 95,
    "description": "Two friends with a long-running plan to get a gig stumble into a trip through time.",
    "atHome": "Disney+, Hulu (subscription)",
    "streamingDate": "2026-03-24",
    "atHomeProviders": [
      "Disney+",
      "Hulu"
    ]
  },
  "obsession-2025": {
    "year": 2026,
    "releaseDate": "2026-05-15",
    "director": "Curry Barker",
    "imdbId": "tt37287335",
    "imdb": "7.8",
    "rtSlug": "obsession_2025",
    "rt": 93,
    "description": "A young man makes a wish for his crush to love him and discovers the cost of getting it.",
    "atHome": "Netflix (subscription)",
    "streamingDate": "2026-06-30",
    "atHomeProviders": [
      "Netflix"
    ]
  },
  "predator-badlands": {
    "year": 2025,
    "releaseDate": "2025-11-07",
    "director": "Dan Trachtenberg",
    "imdbId": "tt31227572",
    "imdb": "7.2",
    "rtSlug": "predator_badlands",
    "rt": 86,
    "description": "An outcast Predator teams up with an android on a planet where almost everything wants them dead.",
    "atHome": "Disney+, Hulu (subscription)",
    "streamingDate": "2026-01-06",
    "atHomeProviders": [
      "Disney+",
      "Hulu"
    ]
  },
  "pressure-2026": {
    "year": 2026,
    "releaseDate": "2026-05-29",
    "director": "Anthony Maras",
    "imdbId": "tt32547691",
    "imdb": "7.3",
    "rtSlug": "pressure_2026",
    "rt": 89,
    "description": "A meteorologist must forecast a brief break in the weather before the Allied D-Day landings.",
    "atHome": "Netflix (subscription)",
    "streamingDate": "2026-06-16",
    "atHomeProviders": [
      "Netflix"
    ]
  },
  "rental-family": {
    "year": 2025,
    "releaseDate": "2025-11-21",
    "director": "HIKARI",
    "imdbId": "tt14142060",
    "imdb": "7.5",
    "rtSlug": "rental_family",
    "rt": 87,
    "description": "An American actor in Tokyo takes a job standing in for strangers’ family and friends.",
    "atHome": "Disney+, Hulu (subscription)",
    "streamingDate": "2026-01-13",
    "atHomeProviders": [
      "Disney+",
      "Hulu"
    ]
  },
  "song-sung-blue-2025": {
    "year": 2025,
    "releaseDate": "2025-10-26",
    "director": "Craig Brewer",
    "imdbId": "tt30343021",
    "imdb": "7.3",
    "rtSlug": "song_sung_blue_2025",
    "rt": 77,
    "description": "Two Milwaukee musicians fall in love while performing as a Neil Diamond tribute act.",
    "atHome": "Netflix (subscription)",
    "streamingDate": "2026-01-13",
    "atHomeProviders": [
      "Netflix"
    ]
  },
  "the-housemaid-2025": {
    "year": 2025,
    "releaseDate": "2025-12-19",
    "director": "Paul Feig",
    "imdbId": "tt27543632",
    "imdb": "6.7",
    "rtSlug": "the_housemaid_2025",
    "rt": 74,
    "description": "A live-in housemaid discovers disturbing secrets inside the wealthy household that employs her.",
    "atHome": "HBO Max (subscription)",
    "streamingDate": "2026-02-03",
    "atHomeProviders": [
      "HBO Max"
    ]
  },
  "the-invite": {
    "year": 2026,
    "releaseDate": "2026-01-24",
    "director": "Olivia Wilde",
    "imdbId": "tt14173636",
    "imdb": "7.4",
    "rtSlug": "the_invite",
    "rt": 95,
    "description": "An uneasy dinner with the upstairs neighbors forces a married couple to confront their own relationship.",
    "atHome": "HBO Max (subscription)",
    "streamingDate": "2026-08-11",
    "atHomeProviders": [
      "HBO Max"
    ],
    "theatricalReleaseDate": "2026-07-10"
  },
  "the-sheep-detectives": {
    "year": 2026,
    "releaseDate": "2026-05-08",
    "director": "Kyle Balda",
    "imdbId": "tt32565993",
    "imdb": "7.3",
    "rtSlug": "the_sheep_detectives",
    "rt": 95,
    "description": "A flock of sheep investigates its shepherd’s death using clues from the mysteries he used to read aloud.",
    "atHome": "Prime Video (subscription)",
    "streamingDate": "2026-06-24",
    "atHomeProviders": [
      "Prime Video"
    ]
  },
  "tony-2026": {
    "year": 2026,
    "releaseDate": "2026-08-07",
    "director": "Matt Johnson",
    "imdbId": "tt33095251",
    "imdb": "7.2",
    "rtSlug": "tony_2026",
    "rt": 93,
    "description": "A young Anthony Bourdain discovers kitchen life during a summer in Provincetown.",
    "atHome": "HBO Max (subscription)",
    "streamingDate": "2026-09-15",
    "atHomeProviders": [
      "HBO Max"
    ],
    "theatricalReleaseDate": "2026-08-21"
  },
  "toy-story-5": {
    "year": 2026,
    "releaseDate": "2026-06-19",
    "director": "Andrew Stanton",
    "imdbId": "tt29355505",
    "imdb": "7.3",
    "rtSlug": "toy_story_5",
    "rt": 92,
    "description": "Woody, Buzz, and the toys face a new rival for Bonnie’s attention: a smart tablet.",
    "atHome": "Disney+ (subscription)",
    "streamingDate": "2026-08-18",
    "atHomeProviders": [
      "Disney+"
    ],
    "theatricalReleaseDate": "2026-06-19"
  },
  "tuner": {
    "year": 2026,
    "releaseDate": "2026-05-22",
    "director": "Daniel Roher",
    "imdbId": "tt33296751",
    "imdb": "7.2",
    "rtSlug": "tuner",
    "rt": 94,
    "description": "A piano tuner with a remarkable ear is drawn into crime when he learns he can crack safes.",
    "atHome": "Paramount+ (subscription)",
    "streamingDate": "2026-06-23",
    "atHomeProviders": [
      "Paramount+"
    ]
  },
  "zootopia-2": {
    "year": 2025,
    "releaseDate": "2025-11-26",
    "director": "Jared Bush, Byron Howard",
    "imdbId": "tt26443597",
    "imdb": "7.3",
    "rtSlug": "zootopia_2",
    "rt": 92,
    "description": "Judy Hopps and Nick Wilde follow a reptile suspect into unfamiliar parts of Zootopia.",
    "atHome": "Disney+ (subscription)",
    "streamingDate": "2026-01-27",
    "atHomeProviders": [
      "Disney+"
    ]
  }
};

const recommendationCatalog = [
  {
    "id": "28-years-later-the-bone-temple",
    "title": "28 Years Later: The Bone Temple",
    "poster": "28-years-later-the-bone-temple-still.jpg",
    "preferences": [
      "excited",
      "emotional",
      "justice",
      "interstellar",
      "horror",
      "knives-out"
    ]
  },
  {
    "id": "backrooms",
    "title": "Backrooms",
    "poster": "backrooms-still.jpg",
    "preferences": [
      "curious",
      "excited",
      "interstellar",
      "dune",
      "back-to-the-future",
      "fellowship",
      "knives-out",
      "horror"
    ]
  },
  {
    "id": "cold-storage-2026",
    "title": "Cold Storage",
    "poster": "cold-storage-2026-still.jpg",
    "preferences": [
      "excited",
      "curious",
      "interstellar",
      "nature",
      "ambition",
      "horror",
      "back-to-the-future",
      "comedy"
    ]
  },
  {
    "id": "disclosure-day",
    "title": "Disclosure Day",
    "poster": "disclosure-day-still.jpg",
    "preferences": [
      "curious",
      "excited",
      "interstellar",
      "truman-show",
      "justice",
      "back-to-the-future",
      "knives-out",
      "drama"
    ]
  },
  {
    "id": "finding-emily",
    "title": "Finding Emily",
    "poster": "finding-emily-still.jpg",
    "preferences": [
      "happy",
      "relaxed",
      "emotional",
      "relationships",
      "ambition",
      "whiplash",
      "romance",
      "comedy"
    ]
  },
  {
    "id": "forgotten-island",
    "title": "Forgotten Island",
    "poster": "forgotten-island-still.jpg",
    "preferences": [
      "happy",
      "relaxed",
      "emotional",
      "dune",
      "relationships",
      "nature",
      "comedy",
      "animation",
      "fellowship"
    ]
  },
  {
    "id": "hoppers",
    "title": "Hoppers",
    "poster": "hoppers-still.jpg",
    "preferences": [
      "happy",
      "relaxed",
      "interstellar",
      "nature",
      "relationships",
      "fellowship",
      "comedy",
      "animation"
    ]
  },
  {
    "id": "making-marie-antoinette",
    "title": "Making Marie Antoinette",
    "poster": "making-marie-antoinette-still.jpg",
    "preferences": [
      "curious",
      "relaxed",
      "emotional",
      "whiplash",
      "hamilton",
      "ambition",
      "relationships",
      "documentary"
    ]
  },
  {
    "id": "mercy-2026",
    "title": "Mercy",
    "poster": "mercy-2026-still.jpg",
    "preferences": [
      "excited",
      "curious",
      "justice",
      "interstellar",
      "truman-show",
      "back-to-the-future",
      "dark-knight",
      "knives-out",
      "drama"
    ]
  },
  {
    "id": "michael",
    "title": "Michael",
    "poster": "michael-still.jpg",
    "preferences": [
      "emotional",
      "happy",
      "whiplash",
      "ambition",
      "relationships",
      "truman-show",
      "drama"
    ]
  },
  {
    "id": "minions-and-monsters",
    "title": "Minions & Monsters",
    "poster": "minions-and-monsters-still.jpg",
    "preferences": [
      "happy",
      "relaxed",
      "dune",
      "whiplash",
      "truman-show",
      "ambition",
      "fellowship",
      "comedy",
      "animation"
    ]
  },
  {
    "id": "mother-mary",
    "title": "Mother Mary",
    "poster": "mother-mary-still.jpg",
    "preferences": [
      "emotional",
      "curious",
      "whiplash",
      "ambition",
      "relationships",
      "truman-show",
      "knives-out",
      "drama"
    ]
  },
  {
    "id": "project-hail-mary",
    "title": "Project Hail Mary",
    "poster": "project-hail-mary-still.jpg",
    "preferences": [
      "curious",
      "emotional",
      "happy",
      "interstellar",
      "nature",
      "relationships",
      "ambition",
      "back-to-the-future"
    ]
  },
  {
    "id": "ready-or-not-2-here-i-come",
    "title": "Ready or Not 2: Here I Come",
    "poster": "ready-or-not-2-here-i-come-still.jpg",
    "preferences": [
      "excited",
      "justice",
      "relationships",
      "ambition",
      "horror",
      "knives-out",
      "comedy"
    ]
  },
  {
    "id": "send-help",
    "title": "Send Help",
    "poster": "send-help-still.jpg",
    "preferences": [
      "excited",
      "curious",
      "ambition",
      "nature",
      "justice",
      "horror",
      "comedy",
      "knives-out"
    ]
  },
  {
    "id": "the-bride-2026",
    "title": "THE BRIDE!",
    "poster": "the-bride-2026-still.jpg",
    "preferences": [
      "emotional",
      "curious",
      "excited",
      "relationships",
      "justice",
      "fellowship",
      "horror",
      "romance",
      "drama"
    ]
  },
  {
    "id": "the-devil-wears-prada-2",
    "title": "The Devil Wears Prada 2",
    "poster": "the-devil-wears-prada-2-still.jpg",
    "preferences": [
      "happy",
      "curious",
      "ambition",
      "truman-show",
      "whiplash",
      "comedy",
      "drama"
    ]
  },
  {
    "id": "the-odyssey-2026",
    "title": "The Odyssey",
    "poster": "the-odyssey-2026-still.jpg",
    "preferences": [
      "excited",
      "emotional",
      "hamilton",
      "dune",
      "nature",
      "relationships",
      "ambition",
      "dark-knight",
      "fellowship"
    ]
  },
  {
    "id": "the-super-mario-galaxy-movie",
    "title": "The Super Mario Galaxy Movie",
    "poster": "the-super-mario-galaxy-movie-still.jpg",
    "preferences": [
      "happy",
      "relaxed",
      "excited",
      "dune",
      "relationships",
      "fellowship",
      "comedy",
      "animation"
    ]
  },
  {
    "id": "the-weight-2026",
    "title": "The Weight",
    "poster": "the-weight-2026-still.jpg",
    "preferences": [
      "excited",
      "emotional",
      "hamilton",
      "justice",
      "nature",
      "relationships",
      "drama",
      "knives-out"
    ]
  },
  {
    "id": "wuthering-heights-2026",
    "title": "Wuthering Heights",
    "poster": "wuthering-heights-2026-still.jpg",
    "preferences": [
      "emotional",
      "relationships",
      "ambition",
      "hamilton",
      "romance",
      "drama"
    ]
  },
  {
    "id": "goat-2026",
    "title": "GOAT",
    "poster": "goat-2026-still.jpg",
    "preferences": [
      "happy",
      "relaxed",
      "sports",
      "ambition",
      "animation",
      "comedy"
    ]
  },
  {
    "id": "avatar-fire-and-ash",
    "title": "Avatar: Fire and Ash",
    "poster": "avatar-fire-and-ash-still.jpg",
    "preferences": [
      "excited",
      "emotional",
      "dune",
      "nature",
      "relationships",
      "back-to-the-future",
      "dark-knight",
      "fellowship"
    ],
    "moreOnly": true
  },
  {
    "id": "hamnet",
    "title": "Hamnet",
    "poster": "hamnet-still.jpg",
    "preferences": [
      "emotional",
      "curious",
      "hamilton",
      "whiplash",
      "relationships",
      "drama",
      "romance"
    ],
    "moreOnly": true
  },
  {
    "id": "marty-supreme",
    "title": "Marty Supreme",
    "poster": "marty-supreme-still.jpg",
    "preferences": [
      "excited",
      "curious",
      "sports",
      "ambition",
      "hamilton",
      "knives-out",
      "comedy",
      "drama"
    ],
    "moreOnly": true
  },
  {
    "id": "nirvanna-the-band-the-show-the-movie",
    "title": "Nirvanna the Band the Show the Movie",
    "poster": "nirvanna-the-band-the-show-the-movie-still.jpg",
    "preferences": [
      "happy",
      "relaxed",
      "whiplash",
      "ambition",
      "comedy"
    ],
    "moreOnly": true
  },
  {
    "id": "obsession-2025",
    "title": "Obsession",
    "poster": "obsession-2025-still.jpg",
    "preferences": [
      "excited",
      "curious",
      "relationships",
      "horror",
      "knives-out"
    ],
    "moreOnly": true
  },
  {
    "id": "predator-badlands",
    "title": "Predator: Badlands",
    "poster": "predator-badlands-still.jpg",
    "preferences": [
      "excited",
      "curious",
      "dune",
      "nature",
      "relationships",
      "back-to-the-future",
      "dark-knight",
      "drama",
      "knives-out"
    ],
    "moreOnly": true
  },
  {
    "id": "pressure-2026",
    "title": "Pressure",
    "poster": "pressure-2026-still.jpg",
    "preferences": [
      "excited",
      "curious",
      "hamilton",
      "interstellar",
      "ambition",
      "drama"
    ],
    "moreOnly": true
  },
  {
    "id": "rental-family",
    "title": "Rental Family",
    "poster": "rental-family-still.jpg",
    "preferences": [
      "emotional",
      "relaxed",
      "happy",
      "relationships",
      "ambition",
      "comedy",
      "drama"
    ],
    "moreOnly": true
  },
  {
    "id": "song-sung-blue-2025",
    "title": "Song Sung Blue",
    "poster": "song-sung-blue-2025-still.jpg",
    "preferences": [
      "happy",
      "emotional",
      "whiplash",
      "relationships",
      "ambition",
      "drama"
    ],
    "moreOnly": true
  },
  {
    "id": "the-housemaid-2025",
    "title": "The Housemaid",
    "poster": "the-housemaid-2025-still.jpg",
    "preferences": [
      "excited",
      "curious",
      "justice",
      "relationships",
      "knives-out",
      "drama"
    ],
    "moreOnly": true
  },
  {
    "id": "the-invite",
    "title": "The Invite",
    "poster": "the-invite-still.jpg",
    "preferences": [
      "happy",
      "curious",
      "emotional",
      "relationships",
      "comedy",
      "drama",
      "romance"
    ],
    "moreOnly": true
  },
  {
    "id": "the-sheep-detectives",
    "title": "The Sheep Detectives",
    "poster": "the-sheep-detectives-still.jpg",
    "preferences": [
      "happy",
      "relaxed",
      "curious",
      "nature",
      "justice",
      "comedy",
      "knives-out",
      "dark-knight"
    ],
    "moreOnly": true
  },
  {
    "id": "tony-2026",
    "title": "Tony",
    "poster": "tony-2026-still.jpg",
    "preferences": [
      "curious",
      "relaxed",
      "ambition",
      "relationships",
      "drama"
    ],
    "moreOnly": true
  },
  {
    "id": "toy-story-5",
    "title": "Toy Story 5",
    "poster": "toy-story-5-still.jpg",
    "preferences": [
      "happy",
      "emotional",
      "truman-show",
      "relationships",
      "comedy",
      "animation"
    ],
    "moreOnly": true
  },
  {
    "id": "tuner",
    "title": "Tuner",
    "poster": "tuner-still.jpg",
    "preferences": [
      "excited",
      "curious",
      "whiplash",
      "justice",
      "ambition",
      "knives-out",
      "drama",
      "romance"
    ],
    "moreOnly": true
  },
  {
    "id": "zootopia-2",
    "title": "Zootopia 2",
    "poster": "zootopia-2-still.jpg",
    "preferences": [
      "happy",
      "excited",
      "justice",
      "relationships",
      "comedy",
      "animation"
    ],
    "moreOnly": true
  }
];

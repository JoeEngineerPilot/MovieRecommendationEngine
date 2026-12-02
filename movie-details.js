// Ratings and U.S. at-home availability snapshot, December 2, 2026.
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
  }
];

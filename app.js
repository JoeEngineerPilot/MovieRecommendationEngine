const categories = [
  {
    id: "mood",
    label: "Desired Mood",
    prompt: "What are you in the mood for?",
    artRow: 1,
    topics: {
      happy: "Happy & Uplifted",
      excited: "Excited & Thrilled",
      curious: "Curious & Thoughtful",
      emotional: "Emotional & Moved",
      relaxed: "Relaxed & Comforted"
    },
    descriptions: {
      happy: "I want to laugh and feel good",
      excited: "I want suspense and adrenaline",
      curious: "I want to be intellectually stimulated or amazed",
      emotional: "I want to feel something profound or meaningful",
      relaxed: "I want to unwind and enjoy something easygoing"
    },
    artColumns: [2, 0, 4, 1, 3],
    photos: {
      happy: "mood-family.png",
      excited: "mood-skydiving.png",
      curious: "mood-puzzle.png"
    }
  },
  { id: "interests", label: "Interests", prompt: "What interests you?", artRow: 0, topics: {
    hamilton: "History & Politics", interstellar: "Science & Engineering",
    whiplash: "Music & Performing Arts", "truman-show": "Media & Society",
    dune: "Imagined Worlds",
    relationships: "Relationships & Family",
    justice: "Crime & Justice",
    sports: "Sports & Competition",
    nature: "Nature & Exploration",
    ambition: "Work & Ambition"
  } },
  { id: "genres", label: "Genres", prompt: "What genres do you like?", artRow: 2, topics: {
    animation: "Animation", "knives-out": "Mystery", "dark-knight": "Action",
    "back-to-the-future": "Science Fiction", fellowship: "Fantasy",
    comedy: "Comedy", drama: "Drama", romance: "Romance",
    documentary: "Documentary", horror: "Horror"
  } }
];
const deck = [].concat(...categories.map(category =>
  Object.keys(category.topics).map((id, index) => ({
    id, topic: category.topics[id], category: category.id, prompt: category.prompt,
    description: category.descriptions ? category.descriptions[id] : "",
    photo: category.photos ? category.photos[id] : undefined,
    row: category.artRow, column: category.artColumns ? category.artColumns[index] : index
  }))
));

function createArtwork({ id, row, column, photo }) {
  if (photo) {
    const image = document.createElement("img");
    image.className = "theme-art mood-photo";
    image.src = photo;
    image.alt = "";
    image.draggable = false;
    return image;
  }
  const art = document.createElement("span");
  art.className = "theme-art";
  const extraAtlas = column >= 5;
  if (extraAtlas) art.classList.add(row === 0 ? "interest-art" : "genre-art");
  art.classList.toggle("animation-art", id === "animation");
  art.setAttribute("aria-hidden", "true");
  art.style.setProperty("--art-x", ((extraAtlas ? column - 5 : column) * 25) + "%");
  art.style.setProperty("--art-y", (row * 50) + "%");
  return art;
}

const byId = id => document.getElementById(id);
const welcomeScreen = byId("welcome-screen");
const selectionScreen = byId("selection-screen");
const selectionHeading = byId("selection-heading");
const selectionOptions = byId("selection-options");
const selectionContinue = byId("continue-selection");
const selectionBack = byId("back-selection");
const calculatingScreen = byId("calculating-screen");
const recommendationScreen = byId("recommendation-screen");
const recommendationActions = byId("recommendation-actions");
const recommendationStage = byId("recommendation-stage");
const recommendationCard = byId("recommendation-card");
const recommendationLayers = byId("recommendation-layers");
const recommendationLimit = 15;
const cardStep = 3;
const selections = { mood: new Set(), interests: new Set(), genres: new Set() };
const movieReactions = new Map();
let recommendedMovies = [];
let drag;
let flight;

function fitViewport() {
  const viewport = window.visualViewport;
  const width = document.documentElement.clientWidth || window.innerWidth;
  const layoutHeight = window.innerHeight || document.documentElement.clientHeight;
  const viewportHeight = viewport && viewport.height > 0 && Math.abs(viewport.scale - 1) < .01
    ? Math.min(viewport.height, layoutHeight) : layoutHeight;
  const height = Math.floor(viewportHeight);
  const style = document.documentElement.style;
  style.setProperty("--viewport-height", height + "px");
  document.documentElement.classList.toggle("compact", height < 420);

  if (!recommendationScreen.hidden) {
    const spread = cardStep * (recommendedMovies.length - 1);
    const centeredWidth = Math.max(0, recommendationStage.clientWidth - 2 * spread);
    const cardHeight = Math.max(0, Math.min(
      recommendationStage.clientHeight - spread,
      Math.floor(centeredWidth * 1.5)
    ));
    style.setProperty("--stack-spread", spread + "px");
    style.setProperty("--poster-height", cardHeight + "px");
    const portraitWidth = Math.floor(cardHeight * 2 / 3);
    const cardWidth = height < 420 && width > height
      ? Math.min(centeredWidth, Math.max(290, Math.floor(centeredWidth * .6), portraitWidth))
      : portraitWidth;
    style.setProperty("--poster-width", Math.max(0, cardWidth) + "px");
  }
  const lists = ["watchlist", "loved-list"];
  const total = lists.reduce((count, list) => count + byId(list + "-grid").children.length, 0);
  const columns = width >= 540 || width > height ? 5 : total > 12 ? 4 : 3;
  style.setProperty("--watchlist-columns", columns);
  lists.forEach(list => {
    const grid = byId(list + "-grid");
    const rows = Math.ceil(grid.children.length / columns);
    byId(list + "-group").style.flexGrow = rows;
    grid.style.setProperty("--watchlist-rows", Math.max(1, rows));
  });
}

function createPreferenceCard(preference) {
  const card = document.createElement("button");
  const caption = document.createElement("span");
  const title = document.createElement("strong");
  card.className = "selection-option";
  caption.className = "card-caption";
  title.className = "card-topic";
  title.textContent = preference.topic;
  caption.appendChild(title);
  title.id = "option-title-" + preference.id;
  card.setAttribute("aria-labelledby", title.id);
  if (preference.description) {
    const description = document.createElement("small");
    description.className = "card-description";
    description.textContent = preference.description;
    caption.appendChild(description);
    description.id = "option-description-" + preference.id;
    card.setAttribute("aria-describedby", description.id);
  }
  card.appendChild(createArtwork(preference));
  card.appendChild(caption);
  return card;
}

function rankedMovies(today = new Date()) {
  const cutoff = new Date(today.getTime());
  const day = cutoff.getDate();
  cutoff.setFullYear(cutoff.getFullYear() - 1);
  if (cutoff.getDate() !== day) cutoff.setDate(0);
  const dateKey = date => date.getFullYear() + "-" +
    ("0" + (date.getMonth() + 1)).slice(-2) + "-" + ("0" + date.getDate()).slice(-2);
  const earliest = dateKey(cutoff);
  const latest = dateKey(today);
  const preferenceGroups = categories.map(category => Array.from(selections[category.id]));
  return recommendationCatalog
    .map((movie, order) => ({
      id: movie.id,
      title: movie.title,
      poster: movie.poster,
      preferences: movie.preferences,
      details: movieDetails[movie.id],
      imdbRating: Number(movieDetails[movie.id].imdb),
      order
    }))
    .filter(movie => {
      const { atHomeProviders, streamingDate, imdb, rt } = movie.details;
      const meetsImdbRating = imdb === null || (Number.isFinite(movie.imdbRating) && movie.imdbRating >= 6);
      const hasOtherProvider = atHomeProviders.some(provider => provider !== "Fandango at Home");
      return meetsImdbRating && Number.isFinite(rt) && rt >= 50 && hasOtherProvider &&
        streamingDate >= earliest && streamingDate <= latest;
    })
    .map(movie => {
      let matchedGroups = 0;
      let coverage = 0;
      preferenceGroups.forEach(group => {
        const matches = group.filter(preference => movie.preferences.includes(preference)).length;
        if (matches > 0) {
          matchedGroups += 1;
          coverage += matches / group.length;
        }
      });
      return Object.assign(movie, { matchedGroups, coverage });
    })
    .sort((first, second) => second.matchedGroups - first.matchedGroups ||
      second.coverage - first.coverage || second.imdbRating - first.imdbRating ||
      second.details.rt - first.details.rt || first.order - second.order)
    .slice(0, recommendationLimit);
}

function renderRecommendationCaption(prefix, details) {
  const imdb = details.imdb === null ? "Not rated yet" : details.imdb + "/10";
  const critics = Number.isFinite(details.rt) ? details.rt + "%" : "Unavailable";
  byId(prefix + "-description").textContent = details.description;
  byId(prefix + "-director").textContent = "Directed by " + details.director;
  byId(prefix + "-ratings").textContent = "IMDb " + imdb + " · Rotten Tomatoes " + critics;
  byId(prefix + "-streaming").textContent = details.atHome;
}

function renderRecommendation() {
  const index = movieReactions.size;
  const movie = recommendedMovies[index];
  if (!movie) {
    showMovieLists();
    return;
  }
  byId("recommendation-position").textContent = `${recommendedMovies.length - index} movies left, including this one.`;
  byId("recommendation-title").textContent = `${movie.title} (${movie.details.year})`;
  renderRecommendationCaption("recommendation", movie.details);
  byId("recommendation-poster").src = "posters/" + movie.poster;
  const next = recommendedMovies[index + 1];
  const preview = byId("recommendation-preview");
  preview.hidden = !next;
  if (next) {
    renderRecommendationCaption("recommendation-preview", next.details);
    byId("recommendation-preview-poster").src = "posters/" + next.poster;
    preview.style.setProperty("--layer-offset", cardStep + "px");
  }

  recommendationLayers.textContent = "";
  for (let depth = recommendedMovies.length - index - 1; depth >= 2; depth -= 1) {
    const layer = document.createElement("div");
    layer.className = "recommendation-layer";
    layer.style.setProperty("--layer-offset", depth * cardStep + "px");
    recommendationLayers.appendChild(layer);
  }
}

function renderMovieList(list, reaction) {
  const movies = recommendedMovies.filter(movie => movieReactions.get(movie.id) === reaction);
  const grid = byId(list + "-grid");
  grid.textContent = "";
  movies.forEach(movie => {
    const tile = document.createElement("li");
    const artwork = document.createElement("div");
    const image = document.createElement("img");
    const title = document.createElement("h3");
    artwork.className = "list-poster";
    image.src = "posters/" + movie.poster;
    image.alt = "";
    title.textContent = movie.title;
    artwork.appendChild(image);
    tile.appendChild(artwork);
    tile.appendChild(title);
    grid.appendChild(tile);
  });
  grid.hidden = movies.length === 0;
  byId(list + "-empty").hidden = movies.length > 0;
}

function showMovieLists() {
  renderMovieList("watchlist", "watchlist");
  renderMovieList("loved-list", "like");
  recommendationScreen.hidden = true;
  byId("watchlist-screen").hidden = false;
  fitViewport();
  byId("watchlist-heading").focus();
}

function showRecommendations() {
  recommendedMovies = rankedMovies();
  movieReactions.clear();
  calculatingScreen.hidden = true;
  const empty = byId("recommendation-empty");
  empty.hidden = recommendedMovies.length !== 0;
  if (!empty.hidden) {
    empty.focus();
    return;
  }
  recommendationScreen.hidden = false;
  renderRecommendation();
  fitViewport();
  recommendationCard.focus();
}

function calculateRecommendations() {
  selectionScreen.hidden = true;
  const message = byId("calculating-message");
  message.textContent = "Calculating recommended movies...";
  calculatingScreen.hidden = false;
  message.focus();
  setTimeout(showRecommendations, 2000);
}

function gestureChoice(x, y, allowDown) {
  if (Math.abs(x) >= Math.abs(y) && x !== 0) return x < 0 ? "pass" : "like";
  if (allowDown && y > 0) return "watchlist";
  return "";
}

function positionCard(card, actions, x, y, choice) {
  card.style.transform = choice === "watchlist"
    ? `translateY(${y}px)`
    : choice ? `translateX(${x}px) rotate(${x / 17}deg)`
      : y ? `translateY(${Math.max(-16, Math.min(16, y / 4))}px)` : "";
  actions.dataset.gesture = choice;
}

function reactToRecommendation(choice) {
  const movie = recommendedMovies[movieReactions.size];
  if (!movie || recommendationScreen.hidden || flight || drag) return;
  movieReactions.set(movie.id, choice);
  animateReaction(recommendationCard, recommendationActions, choice, renderRecommendation);
}

function animateReaction(card, actions, choice, advance) {
  card.classList.remove("returning");
  if (typeof card.animate !== "function" || matchMedia("(prefers-reduced-motion: reduce)").matches) {
    positionCard(card, actions, 0, 0, "");
    advance();
    return;
  }
  actions.dataset.gesture = choice;
  const direction = choice === "like" ? 1 : -1;
  const exitTransform = choice === "watchlist"
    ? `translateY(${card.offsetHeight + 50}px)`
    : `translateX(${direction * (card.offsetWidth + 100)}px) rotate(${direction * 24}deg)`;
  flight = card.animate([
    { transform: card.style.transform || "none", opacity: 1 },
    { transform: exitTransform, opacity: 0 }
  ], { duration: 210, easing: "ease-out", fill: "forwards" });
  flight.onfinish = () => {
    flight.cancel();
    flight = undefined;
    positionCard(card, actions, 0, 0, "");
    advance();
  };
}

function enableSwipes(container, actions, commit) {
  function start(target, point, pointerId) {
    const card = target.closest(".swipe-card");
    if (!card || flight || drag) return;
    drag = { card, pointerId, x: point.clientX, y: point.clientY };
    card.classList.remove("returning");
    card.classList.add("dragging");
    return card;
  }

  function move(point, pointerId) {
    if (!drag || drag.pointerId !== pointerId) return;
    const x = point.clientX - drag.x;
    const y = point.clientY - drag.y;
    positionCard(drag.card, actions, x, y, gestureChoice(x, y, true));
  }

  function end(point, pointerId, released) {
    if (!drag || drag.pointerId !== pointerId) return;
    const { card, x, y } = drag;
    drag = undefined;
    card.classList.remove("dragging");
    const deltaX = point.clientX - x;
    const deltaY = point.clientY - y;
    const choice = gestureChoice(deltaX, deltaY, true);
    const distance = choice === "watchlist" ? deltaY : Math.abs(deltaX);
    const threshold = Math.min(90, card.offsetWidth * .27);
    if (released && choice && distance >= threshold) {
      commit(choice);
    } else {
      card.classList.add("returning");
      positionCard(card, actions, 0, 0, "");
    }
  }

  if (window.PointerEvent) {
    container.addEventListener("pointerdown", event => {
      if (event.pointerType === "touch" || !event.isPrimary || event.button !== 0) return;
      const card = start(event.target, event, event.pointerId);
      if (!card) return;
      event.preventDefault();
      if (typeof card.setPointerCapture === "function") card.setPointerCapture(event.pointerId);
    });
    container.addEventListener("pointermove", event => move(event, event.pointerId));
    for (const type of ["pointerup", "pointercancel", "lostpointercapture"]) {
      container.addEventListener(type, event => end(event, event.pointerId, type === "pointerup"));
    }
  }

  container.addEventListener("touchstart", event => {
    if (event.touches.length !== 1) return;
    const point = event.changedTouches[0];
    start(event.target, point, point.identifier);
  }, { passive: true });
  container.addEventListener("touchmove", event => {
    const point = Array.prototype.find.call(event.changedTouches, touch => drag && touch.identifier === drag.pointerId);
    if (!point) return;
    if (event.cancelable) event.preventDefault();
    move(point, point.identifier);
  }, { passive: false });
  for (const type of ["touchend", "touchcancel"]) {
    container.addEventListener(type, event => {
      const point = Array.prototype.find.call(event.changedTouches, touch => drag && touch.identifier === drag.pointerId);
      if (point) end(point, point.identifier, type === "touchend");
    });
  }
}

const startButton = byId("get-started");
startButton.addEventListener("click", () => {
  if (welcomeScreen.hidden || startButton.disabled) return;
  startButton.disabled = true;
  startButton.classList.add("starting");
  function startRating() {
    welcomeScreen.hidden = true;
    showSelection("mood");
  }
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) startRating();
  else setTimeout(startRating, 240);
});
let selectionCards = [];

function showSelection(categoryId) {
  selectionCards = deck.filter(card => card.category === categoryId);
  selectionScreen.dataset.category = categoryId;
  const selectedPreferences = selections[categoryId];
  selectionContinue.disabled = selectedPreferences.size === 0;
  selectionBack.hidden = categoryId === "mood";
  selectionHeading.textContent = selectionCards[0].prompt;
  selectionOptions.textContent = "";
  selectionCards.forEach(preference => {
    const button = createPreferenceCard(preference);
    button.type = "button";
    button.setAttribute("aria-pressed", String(selectedPreferences.has(preference.id)));
    button.addEventListener("click", () => {
      if (selectedPreferences.has(preference.id)) selectedPreferences.delete(preference.id);
      else selectedPreferences.add(preference.id);
      const selected = selectedPreferences.has(preference.id);
      button.setAttribute("aria-pressed", String(selected));
      button.classList.toggle("is-flipping", selected);
      selectionContinue.disabled = selectedPreferences.size === 0;
    });
    selectionOptions.appendChild(button);
  });
  selectionScreen.hidden = false;
  selectionHeading.focus();
}

selectionBack.addEventListener("click", () => {
  if (!selectionScreen.hidden && !selectionBack.hidden) showSelection(selectionCards[0].category === "genres" ? "interests" : "mood");
});
selectionContinue.addEventListener("click", () => {
  if (selectionScreen.hidden || !selectionCards.length) return;
  const selectedPreferences = selections[selectionCards[0].category];
  if (!selectedPreferences.size) return;
  if (selectionCards[0].category === "mood") {
    showSelection("interests");
    return;
  }
  if (selectionCards[0].category === "interests") {
    showSelection("genres");
    return;
  }
  calculateRecommendations();
});
enableSwipes(recommendationStage, recommendationActions, reactToRecommendation);
recommendationActions.addEventListener("click", event => {
  const button = event.target.closest("[data-reaction]");
  if (button) reactToRecommendation(button.dataset.reaction);
});
document.addEventListener("keydown", event => {
  if (recommendationScreen.hidden || event.repeat || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || !["ArrowLeft", "ArrowRight"].includes(event.key)) return;
  event.preventDefault();
  const choice = event.key === "ArrowRight" ? "like" : "pass";
  reactToRecommendation(choice);
});
fitViewport();
window.addEventListener("resize", fitViewport);
window.addEventListener("orientationchange", fitViewport);
if (window.visualViewport) window.visualViewport.addEventListener("resize", fitViewport);
if (document.fonts) document.fonts.ready.then(fitViewport);

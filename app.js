const categories = [
  {
    id: "mood",
    label: "Desired Mood",
    artRow: 1,
    topics: {
      "chill-out": "I want to chill out",
      "mentally-engaged": "Get me mentally engaged",
      background: "Play something in background",
      excite: "Excite me"
    },
    artColumns: [3, 4, 1, 2]
  },
  { id: "interests", label: "Interests", artRow: 0, topics: {
    hamilton: "History and politics", interstellar: "Science and Engineering",
    whiplash: "Music and performance", "truman-show": "Media and society",
    dune: "Imagined worlds"
  } },
  { id: "genres", label: "Genres", artRow: 2, topics: {
    animation: "Animation", "knives-out": "Mystery", "dark-knight": "Action",
    "back-to-the-future": "Science fiction", fellowship: "Fantasy"
  } }
];
const deck = [].concat(...categories.map(category =>
  Object.keys(category.topics).map((id, index) => ({
    id, topic: category.topics[id], category: category.id,
    row: category.artRow, column: category.artColumns ? category.artColumns[index] : index
  }))
));

function createArtwork({ id, row, column }) {
  const art = document.createElement("div");
  art.className = "theme-art";
  art.classList.toggle("animation-art", id === "animation");
  art.setAttribute("aria-hidden", "true");
  art.style.setProperty("--art-x", (column * 25) + "%");
  art.style.setProperty("--art-y", (row * 50) + "%");
  return art;
}

const byId = id => document.getElementById(id);
const stage = byId("deck-stage");
const topic = byId("card-topic");
const deckActions = document.querySelector(".deck-actions");
const passButton = byId("pass");
const likeButton = byId("like");
const ratingScreen = byId("rating-screen");
const calculatingScreen = byId("calculating-screen");
const recommendationScreen = byId("recommendation-screen");
const recommendationActions = byId("recommendation-actions");
const recommendationStage = byId("recommendation-stage");
const recommendationCard = byId("recommendation-card");
const answers = new Map();
const movieReactions = new Map();
let recommendedMovies = [];
const indicators = categories.map(({ id, label, topics }) => {
  const section = document.createElement("div");
  const title = document.createElement("span");
  const meter = document.createElement("div");
  const ids = Object.keys(topics);
  const stripes = ids.map(() => document.createElement("span"));
  section.dataset.category = id;
  title.className = "progress-label";
  title.textContent = label;
  meter.className = "progress-stripes";
  meter.setAttribute("role", "progressbar");
  meter.setAttribute("aria-label", label);
  meter.setAttribute("aria-valuemin", "0");
  meter.setAttribute("aria-valuemax", String(ids.length));
  stripes.forEach(stripe => meter.appendChild(stripe));
  section.appendChild(title);
  section.appendChild(meter);
  byId("category-progress").appendChild(section);
  return { section, meter, stripes, ids };
});
let activeCard;
let drag;
let flight;

function fitViewport() {
  const viewport = window.visualViewport;
  const width = Math.floor(viewport && viewport.scale === 1 ? viewport.width : window.innerWidth);
  const height = Math.floor(viewport && viewport.scale === 1 ? viewport.height : window.innerHeight);
  const style = document.documentElement.style;
  style.setProperty("--viewport-height", height + "px");
  document.documentElement.classList.toggle("compact", height < 420);

  if (!ratingScreen.hidden) {
    const available = ratingScreen.clientHeight - topic.offsetHeight -
      byId("category-progress").offsetHeight - deckActions.offsetHeight - 49;
    const cardHeight = Math.max(1, Math.min(650, available, Math.floor(width * 1.25 - 5)));
    style.setProperty("--card-height", cardHeight + "px");
    style.setProperty("--card-width", Math.max(1, Math.min(width - 4, cardHeight)) + "px");
  }
  if (!recommendationScreen.hidden) {
    const cardHeight = Math.min(recommendationStage.clientHeight, Math.floor(recommendationStage.clientWidth * 1.5));
    style.setProperty("--poster-height", cardHeight + "px");
    style.setProperty("--poster-width", Math.floor(cardHeight * 2 / 3) + "px");
  }
  const watchlist = byId("watchlist-grid");
  const columns = width >= 540 || width > height ? 5 : 3;
  style.setProperty("--watchlist-columns", columns);
  style.setProperty("--watchlist-rows", Math.max(1, Math.ceil(watchlist.children.length / columns)));
}

function render() {
  const remainingCards = deck.filter(({ id }) => !answers.has(id));
  activeCard = remainingCards[0];
  topic.hidden = !activeCard;
  topic.textContent = activeCard ? activeCard.topic : "";
  for (const { section, meter, stripes, ids } of indicators) {
    const count = ids.filter(id => answers.has(id)).length;
    section.setAttribute("aria-current", String(Boolean(activeCard && section.dataset.category === activeCard.category)));
    meter.setAttribute("aria-valuenow", String(count));
    stripes.forEach((stripe, index) => stripe.classList.toggle("filled", index < count));
  }
  stage.textContent = "";
  if (activeCard) {
    const card = document.createElement("article");
    card.className = "swipe-card";
    card.setAttribute("aria-labelledby", "card-topic");
    card.appendChild(createArtwork(activeCard));
    stage.appendChild(card);

    const next = remainingCards[1];
    if (next) {
      const preview = createArtwork(next);
      preview.classList.add("next-art");
      stage.appendChild(preview);
    }
  }
  passButton.disabled = !activeCard;
  likeButton.disabled = !activeCard;
  fitViewport();
}

function rankedMovies() {
  const score = movie => movie.preferences.reduce((total, preference) =>
    total + (answers.get(preference) === "like" ? 1 : answers.get(preference) === "pass" ? -1 : 0), 0
  );
  return recommendationCatalog
    .map((movie, order) => Object.assign({}, movie, { score: score(movie), details: movieDetails[movie.id], order }))
    .sort((first, second) => second.score - first.score || second.details.rt - first.details.rt || first.order - second.order)
    .slice(0, 10);
}

function renderRecommendation() {
  const index = movieReactions.size;
  const movie = recommendedMovies[index];
  if (!movie) {
    showWatchlist();
    return;
  }
  byId("recommendation-position").textContent = `${index + 1} of ${recommendedMovies.length}`;
  byId("recommendation-title").textContent = `${movie.title} (${movie.details.year})`;
  byId("recommendation-poster").src = "posters/" + movie.poster;
  const next = recommendedMovies[index + 1];
  const preview = byId("recommendation-preview");
  preview.hidden = !next;
  if (next) preview.src = "posters/" + next.poster;
}

function showWatchlist() {
  const saved = recommendedMovies.filter(movie => movieReactions.get(movie.id) === "watchlist");
  const tiles = saved.map(movie => {
    const tile = document.createElement("li");
    const image = document.createElement("img");
    const title = document.createElement("h3");
    image.src = "posters/" + movie.poster;
    image.alt = "";
    title.textContent = movie.title;
    tile.appendChild(image);
    tile.appendChild(title);
    return tile;
  });
  const grid = byId("watchlist-grid");
  grid.textContent = "";
  tiles.forEach(tile => grid.appendChild(tile));
  byId("watchlist-empty").hidden = saved.length > 0;
  recommendationScreen.hidden = true;
  byId("watchlist-screen").hidden = false;
  fitViewport();
  window.scrollTo(0, 0);
  byId("watchlist-heading").focus();
}

function showRecommendations() {
  recommendedMovies = rankedMovies();
  movieReactions.clear();
  calculatingScreen.hidden = true;
  recommendationScreen.hidden = false;
  renderRecommendation();
  fitViewport();
  window.scrollTo(0, 0);
  byId("recommendation-title").focus();
}

function calculateRecommendations() {
  ratingScreen.hidden = true;
  const message = byId("calculating-message");
  message.textContent = `All ${deck.length} cards rated, calculating recommended shows...`;
  calculatingScreen.hidden = false;
  message.focus();
  setTimeout(showRecommendations, 2000);
}

function announce(message) {
  byId("announcement").textContent = message + (activeCard ? " " + activeCard.topic + " is ready to swipe." : " No cards left.");
}

function gestureChoice(x, y, allowDown) {
  if (Math.abs(x) >= Math.abs(y) && x !== 0) return x < 0 ? "pass" : "like";
  if (allowDown && y > 0) return "watchlist";
  return "";
}

function positionCard(card, actions, x, y, choice) {
  card.style.transform = choice === "watchlist"
    ? `translateY(${y}px)`
    : choice ? `translateX(${x}px) rotate(${x / 17}deg)` : "";
  actions.dataset.gesture = choice;
}

function react(choice) {
  if (!activeCard || flight || drag) return;
  const preference = activeCard;
  const card = stage.firstElementChild;
  answers.set(preference.id, choice);
  animateReaction(card, deckActions, choice, () => {
    render();
    if (activeCard) announce(`${choice === "like" ? "Liked" : "Passed on"} ${preference.topic}.`);
    else calculateRecommendations();
  });
}

function reactToRecommendation(choice) {
  const movie = recommendedMovies[movieReactions.size];
  if (!movie || recommendationScreen.hidden || flight || drag) return;
  movieReactions.set(movie.id, choice);
  animateReaction(recommendationCard, recommendationActions, choice, renderRecommendation);
}

function animateReaction(card, actions, choice, advance) {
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

function enableSwipes(container, actions, commit, allowDown = false) {
  function start(target, point, pointerId) {
    const card = target.closest(".swipe-card");
    if (!card || flight || drag) return;
    drag = { card, pointerId, x: point.clientX, y: point.clientY };
    card.classList.add("dragging");
    return card;
  }

  function move(point, pointerId) {
    if (!drag || drag.pointerId !== pointerId) return;
    const x = point.clientX - drag.x;
    const y = point.clientY - drag.y;
    positionCard(drag.card, actions, x, y, gestureChoice(x, y, allowDown));
  }

  function end(point, pointerId, released) {
    if (!drag || drag.pointerId !== pointerId) return;
    const { card, x, y } = drag;
    drag = undefined;
    card.classList.remove("dragging");
    const deltaX = point.clientX - x;
    const deltaY = point.clientY - y;
    const choice = gestureChoice(deltaX, deltaY, allowDown);
    const distance = choice === "watchlist" ? deltaY : Math.abs(deltaX);
    const threshold = Math.min(90, card.offsetWidth * .27);
    if (released && choice && distance >= threshold) {
      commit(choice);
    } else {
      positionCard(card, actions, 0, 0, "");
    }
  }

  if (window.PointerEvent) {
    container.addEventListener("pointerdown", event => {
      if (!event.isPrimary || event.button !== 0) return;
      const card = start(event.target, event, event.pointerId);
      if (card) card.setPointerCapture(event.pointerId);
    });
    container.addEventListener("pointermove", event => move(event, event.pointerId));
    for (const type of ["pointerup", "pointercancel", "lostpointercapture"]) {
      container.addEventListener(type, event => end(event, event.pointerId, type === "pointerup"));
    }
  } else {
    container.addEventListener("touchstart", event => {
      if (event.touches.length !== 1) return;
      const point = event.changedTouches[0];
      start(event.target, point, point.identifier);
    }, { passive: true });
    container.addEventListener("touchmove", event => {
      const point = Array.prototype.find.call(event.changedTouches, touch => drag && touch.identifier === drag.pointerId);
      if (!point) return;
      event.preventDefault();
      move(point, point.identifier);
    }, { passive: false });
    for (const type of ["touchend", "touchcancel"]) {
      container.addEventListener(type, event => {
        const point = Array.prototype.find.call(event.changedTouches, touch => drag && touch.identifier === drag.pointerId);
        if (point) end(point, point.identifier, type === "touchend");
      });
    }
  }
}

enableSwipes(stage, deckActions, react);
enableSwipes(recommendationStage, recommendationActions, reactToRecommendation, true);
passButton.addEventListener("click", () => react("pass"));
likeButton.addEventListener("click", () => react("like"));
recommendationActions.addEventListener("click", event => {
  const button = event.target.closest("[data-reaction]");
  if (button) reactToRecommendation(button.dataset.reaction);
});
document.addEventListener("keydown", event => {
  if ((!activeCard && recommendationScreen.hidden) || event.repeat || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || !["ArrowLeft", "ArrowRight"].includes(event.key)) return;
  event.preventDefault();
  const choice = event.key === "ArrowRight" ? "like" : "pass";
  if (recommendationScreen.hidden) react(choice);
  else reactToRecommendation(choice);
});
render();
window.addEventListener("resize", fitViewport);
window.addEventListener("orientationchange", fitViewport);
if (window.visualViewport) window.visualViewport.addEventListener("resize", fitViewport);
if (document.fonts) document.fonts.ready.then(fitViewport);

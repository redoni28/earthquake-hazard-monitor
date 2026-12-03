/* BEGIN Dren Veliu. */
import { initControls, setStatus } from "./controls.js";
import { loadEarthquakes, getSeverity } from "./api.js";
import { renderEvents, renderEventDetails } from "./events.js";
import { initMap, updateMap, focusEvent } from "./map.js";
import { renderFeaturedEvents } from "./featured.js";

const detailsHost = document.getElementById("details-host");
const initialDetails = detailsHost.cloneNode(true);

let settings;
let loadedEvents = [];
let visibleEvents = [];
let selectedId = null;
let requestNumber = 0;
let feedState = "loading";

function compareNumbers(left, right, direction) {
  const leftKnown = Number.isFinite(left);
  const rightKnown = Number.isFinite(right);
  if (!leftKnown && !rightKnown) return 0;
  if (!leftKnown) return 1;
  if (!rightKnown) return -1;
  return direction === "asc" ? left - right : right - left;
}

function selectEvent(id) {
  const event = visibleEvents.find(item => item.id === id);
  if (!event) return;
  selectedId = id;
  renderEventDetails(event);
  if (Number.isFinite(event.latitude) && Math.abs(event.latitude) <= 90 &&
      Number.isFinite(event.longitude) && Math.abs(event.longitude) <= 180) {
    focusEvent(id);
  }
}

function updateViews(events) {
  visibleEvents = events;
  if (selectedId !== null && !events.some(event => event.id === selectedId)) {
    selectedId = null;
    detailsHost.replaceChildren(...initialDetails.cloneNode(true).childNodes);
  }
  renderEvents(events, { onSelect: selectEvent });
  updateMap(events);
  renderFeaturedEvents(events, { onSelect: selectEvent, getSeverity });
}

function applySettings() {
  const { minMagnitude, sortBy, sortDirection } = settings;
  const matching = loadedEvents.filter(event =>
    minMagnitude === "all" ||
    (Number.isFinite(event.magnitude) && event.magnitude >= minMagnitude)
  );
  const field = sortBy === "depth" ? "depthKm" : sortBy;
  matching.sort((a, b) => compareNumbers(a[field], b[field], sortDirection));
  updateViews(matching);

  if (matching.length) {
    setStatus({ state: "ready", message: `Showing ${matching.length} of ${loadedEvents.length} earthquakes.` });
  } else {
    const message = loadedEvents.length
      ? "No earthquakes match this minimum magnitude. Choose a lower threshold."
      : "No earthquakes were reported for this time period. Try a different period.";
    setStatus({ state: "empty", message });
  }
}

async function loadRange() {
  const currentRequest = ++requestNumber;
  feedState = "loading";
  loadedEvents = [];
  updateViews([]);
  setStatus({ state: "loading", message: "Loading earthquakes for the selected time period…" });

  let events;
  try {
    events = await loadEarthquakes({ range: settings.range });
    if (!Array.isArray(events)) throw new TypeError("Expected an array of earthquakes.");
  } catch {
    if (currentRequest !== requestNumber) return;
    feedState = "error";
    setStatus({ state: "error", message: "Could not load this earthquake feed. Check your connection and retry." });
    return;
  }
  if (currentRequest !== requestNumber) return;
  loadedEvents = events;
  feedState = "ready";
  applySettings();
}

function changeSettings(next) {
  const rangeChanged = settings?.range !== next.range;
  settings = next;
  if (rangeChanged) {
    loadRange();
  } else if (feedState === "ready") {
    applySettings();
  }
}

/* END Dren Veliu. */
/* BEGIN Redon Istogu. */
initMap({ onSelect: selectEvent, getSeverity });
/* END Redon Istogu. */
/* BEGIN Dren Veliu. */
initControls({ onChange: changeSettings, onRetry: loadRange });
loadRange();
/* END Dren Veliu. */

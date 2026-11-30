/* BEGIN Redon Istogu. */
const severityLabels = Object.freeze({ mild: "Mild", moderate: "Moderate", severe: "Severe", unknown: "Unknown" });

function hasMagnitude(event) {
  return typeof event.magnitude === "number" && Number.isFinite(event.magnitude);
}

function defaultSeverity(magnitude) {
  if (typeof magnitude !== "number" || !Number.isFinite(magnitude)) return "unknown";
  if (magnitude < 2.5) return "mild";
  return magnitude < 4.5 ? "moderate" : "severe";
}

function eventLocation(event) {
  if (typeof event.place === "string" && event.place.trim()) return event.place.trim();
  if (Number.isFinite(event.latitude) && Math.abs(event.latitude) <= 90 && Number.isFinite(event.longitude) && Math.abs(event.longitude) <= 180) {
    return `${event.latitude.toFixed(2)}°, ${event.longitude.toFixed(2)}°`;
  }
  return "Location unavailable";
}

function eventTime(timestamp) {
  if (typeof timestamp !== "number" || !Number.isFinite(timestamp)) return null;
  const date = new Date(timestamp);
  if (!Number.isFinite(date.getTime())) return null;
  return {
    iso: date.toISOString(),
    label: `${new Intl.DateTimeFormat("en-GB", {
      day: "numeric", month: "short", year: "numeric",
      hour: "2-digit", minute: "2-digit", timeZone: "UTC"
    }).format(date)} UTC`
  };
}

export function renderFeaturedEvents(events, { onSelect, getSeverity = defaultSeverity } = {}) {
  const host = document.getElementById("featured-host");
  if (!host) return 0;
  const resolveSeverity = typeof getSeverity === "function" ? getSeverity : defaultSeverity;
  const ranked = (Array.isArray(events) ? events : [])
    .filter(event => event && typeof event.id === "string" && event.id.trim())
    .slice()
    .sort((left, right) => {
      const leftKnown = hasMagnitude(left);
      const rightKnown = hasMagnitude(right);
      if (leftKnown !== rightKnown) return leftKnown ? -1 : 1;
      if (leftKnown && left.magnitude !== right.magnitude) return right.magnitude - left.magnitude;
      return 0;
    })
    .slice(0, 3);
  const fragment = document.createDocumentFragment();

  if (ranked.length === 0) {
    const column = document.createElement("div");
    column.className = "col-12";
    const empty = document.createElement("div");
    empty.className = "featured-empty";
    const title = document.createElement("strong");
    title.textContent = "No featured events yet";
    const description = document.createElement("p");
    description.textContent = "The highest-magnitude earthquakes in your selected feed will appear here.";
    empty.append(title, description);
    column.append(empty);
    fragment.append(column);
  }

  for (const event of ranked) {
    const rawSeverity = hasMagnitude(event) ? resolveSeverity(event.magnitude) : "unknown";
    const severity = Object.hasOwn(severityLabels, rawSeverity) ? rawSeverity : "unknown";
    const location = eventLocation(event);
    const column = document.createElement("div");
    column.className = "col-12 col-md-6 col-xl-4";
    const card = document.createElement("article");
    card.className = `featured-card ${severity}`;
    card.dataset.eventId = event.id;
    const top = document.createElement("div");
    top.className = "featured-card-top";
    const magnitudeGroup = document.createElement("div");
    const magnitude = document.createElement("span");
    magnitude.className = "magnitude-value";
    magnitude.textContent = hasMagnitude(event) ? event.magnitude.toFixed(1) : "N/A";
    const magnitudeLabel = document.createElement("span");
    magnitudeLabel.className = "magnitude-label";
    magnitudeLabel.textContent = "MAGNITUDE";
    magnitudeGroup.append(magnitude, magnitudeLabel);
    const badge = document.createElement("span");
    badge.className = `severity-badge ${severity}`;
    badge.textContent = severityLabels[severity];
    top.append(magnitudeGroup, badge);
    const place = document.createElement("h3");
    place.className = "featured-place";
    place.textContent = location;
    const formattedTime = eventTime(event.time);
    const time = document.createElement(formattedTime ? "time" : "span");
    time.className = "featured-time";
    if (formattedTime) time.dateTime = formattedTime.iso;
    time.textContent = formattedTime?.label ?? "Event time unavailable";
    const button = document.createElement("button");
    button.type = "button";
    button.className = "featured-button";
    button.textContent = "View event details";
    button.setAttribute("aria-label", `View event details for ${location}`);
    if (typeof onSelect === "function") {
      button.addEventListener("click", () => onSelect(event.id));
    } else {
      button.disabled = true;
      button.title = "Event details are not available yet";
    }
    card.append(top, place, time, button);
    column.append(card);
    fragment.append(column);
  }

  host.replaceChildren(fragment);
  host.dataset.eventCount = String(ranked.length);
  return ranked.length;
}
/* END Redon Istogu. */

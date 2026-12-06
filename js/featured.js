/* BEGIN Redon Istogu. */
import { getSeverity } from "./api.js";

function element(tag, className, text) {
  const node = document.createElement(tag);
  node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

export function renderFeaturedEvents(events, { onSelect } = {}) {
  const host = document.getElementById("featured-host");
  const strongest = events
    .filter(event => event.magnitude !== null)
    .sort((a, b) => b.magnitude - a.magnitude)
    .slice(0, 3);

  if (strongest.length === 0) {
    host.replaceChildren(element("p", "col-12 text-body-secondary", "No featured earthquakes for this selection."));
    return;
  }

  host.replaceChildren(...strongest.map(event => {
    const severity = getSeverity(event.magnitude);
    const column = element("div", "col-12 col-md-4");
    const card = element("article", `card h-100 featured-card ${severity}`);
    const body = element("div", "card-body d-flex flex-column");

    const top = element("div", "d-flex justify-content-between align-items-start mb-3");
    top.append(
      element("span", "fs-2 fw-bold", event.magnitude.toFixed(1)),
      element("span", `severity-badge ${severity}`, severity[0].toUpperCase() + severity.slice(1))
    );

    const button = element("button", "btn btn-sm btn-outline-success mt-auto align-self-start", "View details");
    button.type = "button";
    button.addEventListener("click", () => onSelect(event.id));

    body.append(
      top,
      element("h3", "h6", event.place),
      element("p", "small text-body-secondary", new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", second: "2-digit", timeZone: "UTC" }).format(new Date(event.time)) + " UTC"),
      button
    );
    card.append(body);
    column.append(card);
    return column;
  }));
}
/* END Redon Istogu. */

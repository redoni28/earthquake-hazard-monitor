
/* BEGIN Fjolla Beha. */

import { getSeverity } from "./api.js";

const severityLabels = {
    mild: "Mild",
    moderate: "Moderate",
    severe: "Severe",
    unknown: "Unknown"
};

function formatMagnitude(magnitude) {
    return Number.isFinite(magnitude)
        ? magnitude.toFixed(1)
        : "Unavailable";
}

function formatDepth(depth) {
    return Number.isFinite(depth)
        ? `${depth} km`
        : "Unavailable";
}

function formatCoordinates(value, direction) {
    if (!Number.isFinite(value)) {
        return "Unavailable";
    }

    return `${Math.abs(value).toFixed(4)}° ${direction}`;
}

function formatEventTime(timestamp) {
    if (!Number.isFinite(timestamp)) {
        return "Time unavailable";
    }

    const date = new Date(timestamp);

    if (!Number.isFinite(date.getTime())) {
        return "Time unavailable";
    }

    return `${new Intl.DateTimeFormat("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        timeZone: "UTC"
    }).format(date)} UTC`;
}

function getSeverityClass(magnitude) {
    const severity = getSeverity(magnitude);

    return Object.hasOwn(severityLabels, severity)
        ? severity
        : "unknown";
}

function createSeverityBadge(severity) {
    const badge = document.createElement("span");

    badge.className = `severity-badge ${severity}`;
    badge.textContent = severityLabels[severity];

    return badge;
}

function createTableCell(content, className = "") {
    const cell = document.createElement("td");

    cell.textContent = content;
    cell.className = className;

    return cell;
}

export function renderEvents(events, { onSelect } = {}) {
    const host = document.getElementById("events-host");

    if (!host) {
        return;
    }

    if (!Array.isArray(events) || events.length === 0) {
        const empty = document.createElement("div");

        empty.className = "events-empty";
        empty.textContent =
            "No earthquake events are available for this selection.";

        host.replaceChildren(empty);
        return;
    }

    const wrapper = document.createElement("div");
    wrapper.className = "table-responsive";

    const table = document.createElement("table");
    table.className = "table table-hover align-middle events-table";

    const caption = document.createElement("caption");
    caption.className = "visually-hidden";
    caption.textContent =
        "Earthquake events with magnitude, location, time and depth.";

    const thead = document.createElement("thead");
    thead.className = "table-light";

    const headerRow = document.createElement("tr");

    for (const heading of [
        "Magnitude",
        "Severity",
        "Location",
        "Event time (UTC)",
        "Depth",
        "Details"
    ]) {
        const th = document.createElement("th");

        th.scope = "col";
        th.textContent = heading;

        headerRow.append(th);
    }

    thead.append(headerRow);

    const tbody = document.createElement("tbody");
    const fragment = document.createDocumentFragment();

    for (const earthquake of events) {
        if (!earthquake || typeof earthquake.id !== "string") {
            continue;
        }

        const row = document.createElement("tr");

        const severity = getSeverityClass(earthquake.magnitude);

        row.append(
            createTableCell(formatMagnitude(earthquake.magnitude))
        );

        const severityCell = document.createElement("td");
        severityCell.append(createSeverityBadge(severity));
        row.append(severityCell);

        row.append(
            createTableCell(
                typeof earthquake.place === "string" &&
                earthquake.place.trim()
                    ? earthquake.place
                    : "Location unavailable",
                "event-location"
            )
        );

        row.append(
            createTableCell(formatEventTime(earthquake.time)),
            createTableCell(formatDepth(earthquake.depthKm))
        );

        const actionCell = document.createElement("td");
        const button = document.createElement("button");

        button.type = "button";
        button.className = "btn btn-sm btn-outline-success";
        button.textContent = "View details";

        button.setAttribute(
            "aria-label",
            `View details for ${earthquake.place || "earthquake"}`
        );

        button.addEventListener("click", () => {
            if (typeof onSelect === "function") {
                onSelect(earthquake.id);
            }
        });

        actionCell.append(button);
        row.append(actionCell);

        fragment.append(row);
    }

    tbody.append(fragment);
    table.append(caption, thead, tbody);
    wrapper.append(table);

    host.replaceChildren(wrapper);
}

function createDetailRow(label, value) {
    const row = document.createElement("div");
    row.className = "event-detail-row";

    const heading = document.createElement("span");
    heading.className = "event-detail-label";
    heading.textContent = label;

    const content = document.createElement("span");
    content.className = "event-detail-value";
    content.textContent = value;

    row.append(heading, content);

    return row;
}

function validUSGSUrl(value) {
    if (typeof value !== "string") {
        return false;
    }

    try {
        const url = new URL(value);

        return url.protocol === "https:"
            && url.hostname === "earthquake.usgs.gov"
            && url.pathname.startsWith("/earthquakes/eventpage/")
            && url.username === ""
            && url.password === "";
    } catch {
        return false;
    }
}

export function renderEventDetails(event) {
    const host = document.getElementById("details-host");

    if (!host) {
        return;
    }

    if (!event) {
        const empty = document.createElement("div");
        empty.className = "empty-detail";

        const title = document.createElement("h4");
        title.textContent = "Select an earthquake";

        const message = document.createElement("p");
        message.textContent =
            "Choose an event from the map, list, or featured cards to explore its details.";

        empty.append(title, message);
        host.replaceChildren(empty);

        return;
    }

    const severity = getSeverityClass(event.magnitude);

    const section = document.createElement("section");
    section.className = "event-detail-card";

    const heading = document.createElement("h4");
    heading.className = "event-detail-title";
    heading.textContent = event.place || "Location unavailable";

    const magnitude = document.createElement("p");
    magnitude.className = "event-detail-magnitude";
    magnitude.textContent =
        `Magnitude ${formatMagnitude(event.magnitude)}`;

    const badge = createSeverityBadge(severity);

    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className =
        "btn btn-outline-success btn-sm event-collapse-toggle";
    toggle.textContent = "Hide event information";
    toggle.dataset.bsToggle = "collapse";
    toggle.dataset.bsTarget = "#event-details-collapse";
    toggle.setAttribute("aria-controls", "event-details-collapse");
    toggle.setAttribute("aria-expanded", "true");

    const panel = document.createElement("div");
    panel.id = "event-details-collapse";
    panel.className = "collapse show";

    const content = document.createElement("div");
    content.className = "event-detail-list";

    content.append(
        createDetailRow(
            "Location",
            event.place || "Location unavailable"
        ),
        createDetailRow(
            "Magnitude",
            formatMagnitude(event.magnitude)
        ),
        createDetailRow(
            "Severity",
            severityLabels[severity]
        ),
        createDetailRow(
            "Event time (UTC)",
            formatEventTime(event.time)
        ),
        createDetailRow(
            "Depth",
            formatDepth(event.depthKm)
        ),
        createDetailRow(
            "Latitude",
            formatCoordinates(
                event.latitude,
                event.latitude >= 0 ? "N" : "S"
            )
        ),
        createDetailRow(
            "Longitude",
            formatCoordinates(
                event.longitude,
                event.longitude >= 0 ? "E" : "W"
            )
        )
    );

    panel.append(content);

    panel.addEventListener("shown.bs.collapse", () => {
        toggle.textContent = "Hide event information";
    });

    panel.addEventListener("hidden.bs.collapse", () => {
        toggle.textContent = "Show event information";
    });

    const linkContainer = document.createElement("div");
    linkContainer.className = "event-source-link";

    if (validUSGSUrl(event.url)) {
        const link = document.createElement("a");

        link.href = event.url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = "View original USGS event";

        linkContainer.append(link);
    } else {
        const unavailable = document.createElement("span");

        unavailable.textContent =
            "Original USGS event link unavailable.";

        linkContainer.append(unavailable);
    }

    section.append(
        heading,
        magnitude,
        badge,
        toggle,
        panel,
        linkContainer
    );

    host.replaceChildren(section);
}

/* END Fjolla Beha. */

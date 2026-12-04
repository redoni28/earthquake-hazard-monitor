
/* BEGIN Fjolla Beha. */

import { getSeverity } from "./api.js";

const severityLabels = {
    mild: "Mild",
    moderate: "Moderate",
    severe: "Severe",
    unknown: "Unknown"
};

const severityClasses = {
    mild: "mild",
    moderate: "moderate",
    severe: "severe",
    unknown: "unknown"
};

function formatMagnitude(value) {
    return Number.isFinite(value) ? value.toFixed(1) : "Unavailable";
}

function formatDepth(value) {
    return Number.isFinite(value) ? `${value} km` : "Unavailable";
}

function formatCoordinates(value, direction) {
    return Number.isFinite(value)
        ? `${Math.abs(value).toFixed(4)}° ${direction}`
        : "Unavailable";
}

function formatEventTime(timestamp) {
    if (!Number.isFinite(timestamp)) return "Time unavailable";

    return `${new Intl.DateTimeFormat("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        timeZone: "UTC"
    }).format(new Date(timestamp))} UTC`;
}

function createSeverityBadge(magnitude) {
    const severity = getSeverity(magnitude);
    const badge = document.createElement("span");

    badge.className = `badge severity-badge ${severityClasses[severity]}`;
    badge.textContent = severityLabels[severity];

    return badge;
}

function createCell(value, className = "") {
    const cell = document.createElement("td");
    cell.className = className;
    cell.textContent = value;
    return cell;
}

export function renderEvents(events, { onSelect } = {}) {
    const host = document.getElementById("events-host");
    if (!host) return;

    if (!Array.isArray(events) || events.length === 0) {
        const alert = document.createElement("div");
        alert.className = "alert alert-info text-center";
        alert.textContent = "No earthquake events are available for this selection.";
        host.replaceChildren(alert);
        return;
    }

    const table = document.createElement("table");
    table.className = "table table-hover align-middle";

    table.innerHTML = `
        <caption class="visually-hidden">
            Earthquake events with magnitude, location, time and depth.
        </caption>
        <thead class="table-light">
            <tr>
                <th scope="col">Magnitude</th>
                <th scope="col">Severity</th>
                <th scope="col">Location</th>
                <th scope="col">Event time (UTC)</th>
                <th scope="col">Depth</th>
                <th scope="col">Details</th>
            </tr>
        </thead>
    `;

    const tbody = document.createElement("tbody");

    events.slice(0, 200).forEach(event => {
        const row = document.createElement("tr");
        const severityCell = document.createElement("td");
        const actionCell = document.createElement("td");
        const button = document.createElement("button");

        severityCell.append(createSeverityBadge(event.magnitude));

        button.type = "button";
        button.className = "btn btn-outline-success btn-sm";
        button.textContent = "View details";
        button.setAttribute("aria-label", `View details for ${event.place}`);

        button.addEventListener("click", () => onSelect?.(event.id));

        actionCell.append(button);

    row.append(
    createCell(formatMagnitude(event.magnitude)),
    severityCell,
    createCell(event.place),
    createCell(formatEventTime(event.time)),
    createCell(formatDepth(event.depthKm)),
    actionCell
);

        tbody.append(row);
    });

    table.append(tbody);

    const wrapper = document.createElement("div");
    wrapper.className = "table-responsive";
    wrapper.append(table);

    host.replaceChildren(wrapper);
}

function createDetailRow(label, value) {
    const row = document.createElement("div");
    row.className = "list-group-item d-flex flex-column gap-1";

    const heading = document.createElement("span");
    heading.className = "small text-secondary fw-semibold";
    heading.textContent = label;

    const content = document.createElement("span");
    content.className = "fw-medium";
    content.textContent = value;

    row.append(heading, content);
    return row;
}

export function renderEventDetails(event) {
    const host = document.getElementById("details-host");
    if (!host) return;

    if (!event) {
        const alert = document.createElement("div");
        alert.className = "alert alert-info";
        alert.textContent = "Select an earthquake from the map, list, or featured cards to explore its details.";
        host.replaceChildren(alert);
        return;
    }

    const section = document.createElement("section");
    section.className = "d-flex flex-column gap-3";

    const heading = document.createElement("h4");
    heading.className = "h5 fw-bold";
    heading.textContent = event.place;

    const magnitude = document.createElement("p");
    magnitude.className = "h3 fw-bold mb-0";
    magnitude.textContent = `Magnitude ${formatMagnitude(event.magnitude)}`;

    const severity = getSeverity(event.magnitude);

    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "btn btn-outline-success btn-sm align-self-start";
    toggle.textContent = "Hide event information";
    toggle.dataset.bsToggle = "collapse";
    toggle.dataset.bsTarget = "#event-details-collapse";
    toggle.setAttribute("aria-controls", "event-details-collapse");
    toggle.setAttribute("aria-expanded", "true");

    const panel = document.createElement("div");
    panel.id = "event-details-collapse";
    panel.className = "collapse show";

    const list = document.createElement("div");
    list.className = "list-group";

    [
        ["Location", event.place],
        ["Magnitude", formatMagnitude(event.magnitude)],
        ["Severity", severityLabels[severity]],
        ["Event time (UTC)", formatEventTime(event.time)],
        ["Depth", formatDepth(event.depthKm)],
        ["Latitude", formatCoordinates(event.latitude, event.latitude >= 0 ? "N" : "S")],
        ["Longitude", formatCoordinates(event.longitude, event.longitude >= 0 ? "E" : "W")]
    ].forEach(([label, value]) => list.append(createDetailRow(label, value)));

    panel.append(list);

    panel.addEventListener("shown.bs.collapse", () => {
        toggle.textContent = "Hide event information";
    });

    panel.addEventListener("hidden.bs.collapse", () => {
        toggle.textContent = "Show event information";
    });

    section.append(heading, magnitude, createSeverityBadge(event.magnitude), toggle, panel);

    if (event.url) {
        const link = document.createElement("a");
        link.href = event.url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.className = "link-success fw-semibold";
        link.textContent = "View original USGS event";
        section.append(link);
    }

    host.replaceChildren(section);
}

/* END Fjolla Beha. */

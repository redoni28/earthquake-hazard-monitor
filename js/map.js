/* BEGIN Leanda Berisha. */
import { getSeverity } from "./api.js";

let map;
let markerLayer;
let selectionCallback;
let mapStatus;
let tileFailed = false;

const markers = new Map();

const colors = {
    mild: "#e1b52a",
    moderate: "#e87b22",
    severe: "#cd3940",
    unknown: "#71828c"
};

export function initMap({ onSelect } = {}) {
    selectionCallback = onSelect;

    if (map) return;

    const container = document.getElementById("map");

    if (!container) return;

    mapStatus = document.createElement("div");
    mapStatus.className = "map-status";
    mapStatus.setAttribute("role", "status");
    container.parentElement.after(mapStatus);

    if (!window.L) {
        mapStatus.textContent =
            "Map unavailable. Please use the earthquake list.";
        return;
    }

    map = L.map(container, {
        preferCanvas: true,
        minZoom: 1
    }).setView([20, 0], 2);

    container.parentElement.querySelector(".map-empty")?.remove();

    const tiles = L.tileLayer(
        "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
        {
            maxZoom: 19,
            attribution:
                '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        }
    );

    tiles.on("loading", () => {
        tileFailed = false;
    });

    tiles.on("tileerror", () => {
        tileFailed = true;
        mapStatus.textContent =
            "Some map tiles are unavailable. Please use the event list if needed.";
    });

    tiles.on("load", () => {
        if (!tileFailed) showMarkerCount();
    });

    tiles.addTo(map);

    markerLayer = L.layerGroup().addTo(map);

    if (window.ResizeObserver) {
        const observer = new ResizeObserver(() => {
            map.invalidateSize({ pan: false });
        });

        observer.observe(container);
    }

    showMarkerCount();
}

function showMarkerCount() {
    if (!mapStatus || tileFailed) return;

    mapStatus.textContent = markers.size
        ? `${markers.size} earthquake locations displayed.`
        : "No earthquake locations to display.";
}

function validCoordinates(event) {
    return Number.isFinite(event.latitude)
        && Number.isFinite(event.longitude)
        && Math.abs(event.latitude) <= 90
        && Math.abs(event.longitude) <= 180;
}

function createPopup(event, severity) {
    const popup = document.createElement("div");
    popup.className = "earthquake-popup";

    const title = document.createElement("h6");
    title.className = "fw-bold mb-2";
    title.textContent = event.place ||
        `${event.latitude}, ${event.longitude}`;

    const magnitude = document.createElement("p");
    magnitude.className = "small my-2";
    magnitude.textContent = `Magnitude: ${
        Number.isFinite(event.magnitude)
            ? event.magnitude
            : "Unknown"
    }`;

    const badge = document.createElement("span");
    badge.className = `severity-badge ${severity}`;
    badge.textContent = severity.charAt(0).toUpperCase()
        + severity.slice(1);

    const time = document.createElement("p");
    time.className = "small my-2";

    const date = new Date(event.time);

    time.textContent = Number.isFinite(event.time)
        && Number.isFinite(date.getTime())
        ? `Time: ${date.toLocaleString("en-GB", {
            timeZone: "UTC"
        })} UTC`
        : "Time unavailable";

    const depth = document.createElement("p");
    depth.className = "small my-2";
    depth.textContent = Number.isFinite(event.depthKm)
        ? `Depth: ${event.depthKm} km`
        : "Depth unavailable";

    const button = document.createElement("button");
    button.type = "button";
    button.className = "btn btn-success btn-sm w-100 mt-2";
    button.textContent = "View event details";

    button.disabled =
        typeof selectionCallback !== "function";

    button.addEventListener("click", () => {
        selectionCallback?.(event.id);
    });

    popup.append(
        title,
        magnitude,
        badge,
        time,
        depth,
        button
    );

    return popup;
}

export function updateMap(events = []) {
    if (!map || !markerLayer) return;

    map.closePopup();
    markerLayer.clearLayers();
    markers.clear();

    const positions = [];

    for (const event of Array.isArray(events) ? events : []) {
        if (!event || !validCoordinates(event)) continue;

        if (typeof event.id !== "string"
            || !event.id.trim()
            || markers.has(event.id)) continue;

        const severity = getSeverity(event.magnitude);

        const position = [
            event.latitude,
            event.longitude
        ];

        const radius = Number.isFinite(event.magnitude)
            ? Math.max(5, Math.min(16, event.magnitude * 2.5))
            : 5;

        const marker = L.circleMarker(position, {
            radius,
            color: "#142f38",
            weight: 1,
            fillColor: colors[severity],
            fillOpacity: 0.8
        });

        marker.bindPopup(() => createPopup(event, severity));

        marker.on("click", () => {
            selectionCallback?.(event.id);
        });

        marker.addTo(markerLayer);

        markers.set(event.id, marker);
        positions.push(position);
    }

    if (positions.length === 0) {
        map.setView([20, 0], 2);
    } else if (positions.length === 1) {
        map.setView(positions[0], 6);
    } else {
        map.fitBounds(positions, {
            padding: [25, 25],
            maxZoom: 8
        });
    }

    showMarkerCount();
}

export function focusEvent(id) {
    if (!map) return;

    const marker = markers.get(id);

    if (!marker) return;

    map.setView(
        marker.getLatLng(),
        Math.max(map.getZoom(), 6)
    );

    marker.openPopup();
}
/* END Leanda Berisha. */

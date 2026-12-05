# Earthquake & Natural Hazard Monitor

Group D · Client Programming

**Live site:** https://redoni28.github.io/earthquake-hazard-monitor/

## What it does

The app fetches recent earthquakes from the [USGS GeoJSON feeds](https://earthquake.usgs.gov/earthquakes/feed/v1.0/geojson.php) (no API key) and shows them in a responsive Bootstrap 5 page:

- **Filters:** time period (past hour, 24 hours, 7 days, 30 days) and minimum magnitude (all, 1.0+, 2.5+, 4.5+).
- **Sorting:** by magnitude, depth or time, ascending or descending.
- **Leaflet map** with a colour-coded marker and popup for each event.
- **Featured cards** for the three strongest earthquakes in the selection.
- **Events table** with magnitude, severity, location, UTC time and depth.
- **Details panel** (collapsible) with coordinates and a link to the USGS event page. It opens from the map, the table or a card.
- **Status alerts** for loading, results, empty results and network errors, with a Retry button.

Severity colours: yellow = mild (below 2.5), orange = moderate (2.5 to below 4.5), red = severe (4.5+), grey = unknown. These are display categories, not official hazard assessments.

## Run locally

JavaScript modules need an HTTP server, so don't open `index.html` directly. From the project folder:

```text
python -m http.server 8000
```

Then open http://localhost:8000/. VS Code Live Server also works. There is no build step. Bootstrap 5.3.9 and Leaflet 1.9.4 load from a CDN, so you need an internet connection.

## How the code fits together

`js/app.js` is the entry point. It loads the feed through `api.js`, filters and sorts the events, and passes the result to the list, map and featured cards. Selecting an event anywhere calls one `selectEvent(id)` function, which opens the details and focuses the map marker.

## Team and file ownership

| Member | Part | Files |
| --- | --- | --- |
| Ahmad Salman | USGS fetch, GeoJSON parsing, severity helper | `js/api.js`, `checks/ahmad/` |
| Dren Veliu | Filters, sorting, status alerts, app wiring | `js/app.js`, `js/controls.js` |
| Fjolla Beha | Events table and collapsible details | `js/events.js`, `css/events.css` |
| Leanda Berisha | Leaflet map, markers and popups | `js/map.js`, `css/map.css` |
| Redon Istogu (group leader) | Page layout, shared styles, featured cards | `index.html`, `css/site.css`, `js/featured.js` |

Each member's code is marked with `BEGIN` / `END` authorship comments, as the brief requires. Team workflow is in [CONTRIBUTING.md](CONTRIBUTING.md) and each member's notes are in [docs/team/](docs/team/).

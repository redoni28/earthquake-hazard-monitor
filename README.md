# Earthquake & Natural Hazard Monitor

Group D - Client Programming

Repository: [redoni28/earthquake-hazard-monitor](https://github.com/redoni28/earthquake-hazard-monitor)

Website: [GitHub Pages](https://redoni28.github.io/earthquake-hazard-monitor/)

## Start here, team

Read [CONTRIBUTING.md](CONTRIBUTING.md) for the branch workflow, file ownership, and review process. Each member has a [task and handoff folder](docs/team/) under `docs/team/`. The [shared team plan](docs/team-plan.md) defines module interfaces and internal milestones. Application code stays in the shared `js/` and `css/` folders.

## Current implementation

The shared repository includes Redon Istogu's layout and featured cards, Dren Veliu's controls and application logic, Leanda Berisha's Leaflet map, and Ahmad Salman's USGS API module. The page currently activates the control interface and base map with a visible message that no earthquake feed is connected. No sample events are published as real data.

Ahmad's `js/api.js` is merged. Fjolla's `js/events.js` is still absent, so Dren's full `app.js` remains inactive on the public page until that import can resolve. Its filtering, sorting, selection, retry, and request-order behavior has been checked locally with test-only substitutes; this does not establish a complete live-data application.

The globe in the hero is decorative, not earthquake data. The data sections show explicit empty states until the relevant components supply real data.

## Run locally

Serve the project folder over HTTP because JavaScript modules do not work reliably through `file://` URLs. For example, from this folder with Python installed:

```text
python -m http.server 8000
```

Open `http://localhost:8000/`. VS Code Live Server is another option. No build step, npm install, or API key is needed for this layout. Bootstrap and Leaflet use HTTPS CDNs and need an internet connection.

## Ownership and integration

| Member | Responsibility | Files |
| --- | --- | --- |
| Ahmad Salman | USGS API and normalized data | `js/api.js`, `checks/ahmad/` |
| Dren Veliu | Controls, sorting, state, and integration | `js/controls.js`, `js/app.js`, `css/controls.css` |
| Fjolla Beha | Event list and collapsible details | `js/events.js`, `css/events.css` (pending) |
| Leanda Berisha | Leaflet map and markers | `js/map.js`, `css/map.css` |
| Redon Istogu | Page shell, shared CSS, featured cards, publishing coordination | `index.html`, `css/site.css`, `js/featured.js`, `README.md` |

The containers are `controls-host`, `status-region`, `featured-host`, `events-host`, `details-host`, and `map`. Replace the relevant host's initial content when rendering. Once Leaflet initializes inside `map`, its background covers the map placeholder; the map owner can also remove `.map-empty` after successful initialization. Preserve provider attribution.

The page loads Bootstrap 5.3.9 and its bundle, Leaflet 1.9.4's global `L`, and the submitted control/map stylesheets. Once `events.js` exists and has passed review, add `./css/events.css` when supplied and replace the final inline module with:

```html
<script type="module" src="./js/app.js"></script>
```

Dren's app imports the modules, initializes the map once, and replaces initial feedback through `setStatus()`. The temporary inline entry currently initializes the map and control interface only, so missing API/detail imports do not break the site. It does not fetch data or perform event filtering. Redon connected the optional shared severity helper in `app.js`; the modified startup line has Redon's own authorship markers. Keep local asset paths relative for the Pages repository subpath.

### Featured renderer

`renderFeaturedEvents(events, { onSelect, getSeverity })` is exported from `js/featured.js`. It targets `featured-host` and returns the number of displayed cards (0 to 3).

Pass normalized events with `id`, `magnitude`, `place`, `time` (UTC epoch milliseconds), `latitude`, and `longitude`. The renderer copies and ranks the array by descending magnitude, preserves input order for ties, places missing/nonfinite magnitudes last, and does not modify the source array or objects. API strings use `textContent`.

`onSelect` receives the event ID. Dren resolves it, opens Fjolla's details, and focuses Leanda's marker where possible. Buttons are disabled if no callback is supplied.

Pass Ahmad's shared `getSeverity` helper as the optional callback during integration. A local fallback uses the agreed thresholds so the renderer works independently before `api.js` exists. Missing magnitude uses `unknown`. Event times display in UTC; absent/invalid fields have explicit fallbacks. Valid zero magnitudes and coordinates are preserved.

Use category classes `mild`, `moderate`, `severe`, and `unknown` with `severity-badge`, `featured-card`, or `legend-dot`. Thresholds are below 2.5, 2.5 to below 4.5, and 4.5 or higher. These are interface labels, not official hazard or safety assessments.

## Review checklist

- Check phone, tablet, and desktop layouts; keyboard focus; navbar and source-information collapse; all five footer names; and asset loading under `/earthquake-hazard-monitor/`.
- Check cards with no data, over three events, zero/negative/missing magnitudes, ties, invalid times, long/HTML-like location text, and selection after repeated rendering.
- Leanda reviews Redon's layout/cards. Each member must review and understand their code and retain only the required BEGIN/END authorship comments in code. Ownership labels identify the planned contributor; members must verify and explain their actual contributions before submission.

## Verification completed for this branch

Ten automated DOM checks passed: ranking/immutability, missing magnitudes and stable ties, empty/invalid input, severity boundaries, helper injection, literal external text, UTC/invalid times, coordinate fallbacks, selection after re-render, and page containers/names/anchors. Temporary QA dependencies are outside the project and are not needed to run it.

The original layout preview loaded without captured JavaScript errors. Navbar and source-information collapse both expanded successfully. At 320, 390, 768, and 1440 pixel viewport settings, the measured document width did not exceed the available viewport.

For the December 2 partial integration, 19 checks passed against the actual merged control, app, map, and featured-card modules using test-only API/event substitutes outside the repository. They cover filter boundaries, both sort directions, missing values, source-array preservation, selection cleanup, failure/retry, empty responses, stale-request ordering, settings during loading, and invalid-input handling. The public entry was separately checked under `/earthquake-hazard-monitor/`: four controls, real OpenStreetMap tiles and zoom, the explicit no-feed message, correct asset paths, and no captured browser errors. Phone (390), tablet (768), and desktop (1440) viewport checks found no horizontal overflow. Test substitutes and sample data are not published. Full real-feed/list/details acceptance remains pending the missing modules.

Ahmad's merged API code passed 17 review checks for normalization, severity boundaries, missing/invalid fields, range URLs, failures, and authorship markers. All four live USGS ranges also loaded successfully in a local browser and supplied the existing map and featured cards. The PR's final code matched that tested version; only its check documentation changed. Full testing of the deployed application remains pending the event/details module.

## Sources

- [Bootstrap quick start](https://getbootstrap.com/docs/5.3/getting-started/introduction/) - 5.3.9 CDN assets with published integrity hashes.
- [Leaflet installation](https://leafletjs.com/install.html) - stable 1.9.4 assets with published integrity hashes.
- [USGS GeoJSON documentation](https://earthquake.usgs.gov/earthquakes/feed/v1.0/geojson.php) - planned data source, not yet fetched by this branch.
- Supplied `CP - Assignment D.pdf` - course requirements.

Third-party library code is loaded externally and is not a team member's contribution.

## Publishing and submission

Work on `feature/redon-layout` and review before merging into `main`. Pages publishes `main` and `/(root)`; a feature-branch push does not update the public website. After integration, verify deployment and test the published URL.

The official deadline is Sunday, December 6, 2026, at 23:59 in the course's deadline timezone. Redon submits the complete final ZIP through myCourses and emails the hosted link to `erogova@auk.org`. The team targets December 6 at 20:00 to leave a buffer. Record the final commit and ensure the ZIP matches the hosted version. This foundation is not the finished assignment or its submission. The mandatory presentation date/time will be announced separately.

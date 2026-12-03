# Group D - Team task plan

Project: Earthquake & Natural Hazard Monitor

Course: Client Programming

Group leader: Redon Istogu

This is a proposed team allocation based on the assignment brief. File names, function names, effort estimates, and internal milestones below are team recommendations, not additional instructor requirements. Adapt them together if an existing implementation already uses different names.

## Shared project links

- Repository: https://github.com/redoni28/earthquake-hazard-monitor
- GitHub Pages: https://redoni28.github.io/earthquake-hazard-monitor/
- Current integration: Redon's layout/cards, Dren's controls/application logic, Leanda's map, and Ahmad's API are merged. The API passed review checks and all four live-feed checks. The public entry still enables only the map and control interface with an explicit no-feed message because Fjolla's event/details module is absent; full startup and final hosted acceptance remain pending.

## Equal division of work

| Member | Main responsibility | Owned files | Peer review |
| --- | --- | --- | --- |
| Ahmad Salman | USGS fetching, GeoJSON parsing, normalized event data, severity helper | `js/api.js`, data-check fixtures under `checks/ahmad/` | Review Dren's controls and sorting |
| Dren Veliu | Filter controls, sorting, application state, loading/error/empty states, module wiring | `js/controls.js`, `js/app.js`, `css/controls.css` | Review Fjolla's list and details |
| Fjolla Beha | Responsive event list/table, event selection, collapsible event details, USGS links | `js/events.js`, `css/events.css` | Review Leanda's map |
| Leanda Berisha | Leaflet map, markers, popups, map selection, filtered-map updates | `js/map.js`, `css/map.css` | Review Redon's layout and featured cards |
| Redon Istogu | Bootstrap page shell, navbar/footer, featured cards, shared styling, deployment and submission | `index.html`, `css/site.css`, `js/featured.js`, `README.md` | Review Ahmad's API/data handling |

Suggested planning allowance: about 10 hours per person. Ahmad, Dren, Fjolla, and Leanda each reserve approximately 6 hours for implementation, 2 for integration/fixes, 1 for peer review, and 1 for presentation preparation. Redon reserves approximately 4 hours for implementation, 2 for publishing/submission coordination, 2 for integration/fixes, 1 for review, and 1 for presentation. These are planning estimates; redistribute unfinished tasks if actual effort becomes uneven. Every member contributes code, tests their own part, reviews another part, and explains their work.

## Agreed module interfaces

Use JavaScript ES modules. Use relative asset/import paths so the app works under `/earthquake-hazard-monitor/` on Pages. Redon owns `index.html`; other members generate their component markup inside the agreed containers rather than editing the page shell independently.

Ahmad supplies `loadEarthquakes({ range })`, returning a Promise of normalized events. Accepted ranges are `hour`, `day`, `week`, and `month`. Use USGS feeds containing all magnitudes for the selected period; Dren applies the magnitude threshold locally. An event has these fields:

| Field | Contract |
| --- | --- |
| `id` | Stable event identifier, string |
| `magnitude` | Number or `null` when unavailable |
| `place` | Location text with coordinate fallback |
| `time` | UTC epoch milliseconds, number |
| `depthKm` | Number or `null` when unavailable |
| `latitude`, `longitude` | Valid numeric coordinates or `null` when unavailable |
| `url` | Valid HTTPS USGS event link or `null` |

Ahmad also exports `getSeverity(magnitude)`: `mild` below 2.5, `moderate` from 2.5 to below 4.5, `severe` at 4.5 or above, and `unknown` for missing magnitude. These are agreed display categories, not official hazard or safety assessments. Redon supplies matching yellow/orange/red/neutral classes and a text legend; everyone uses both labels and colors.

- Dren: `initControls({ onChange, onRetry })` and `setStatus({ state, message })`; the change callback supplies `{ range, minMagnitude, sortBy, sortDirection }`. State is `loading`, `ready`, `empty`, or `error`.
- Fjolla: `renderEvents(events, { onSelect })` and `renderEventDetails(event)`.
- Leanda: `initMap({ onSelect })`, `updateMap(events)`, and `focusEvent(id)`.
- Redon: `renderFeaturedEvents(events, { onSelect })`.
- Selection callbacks receive an event ID. Dren resolves the ID, opens Fjolla's details, and focuses Leanda's map marker. A non-plottable event still opens its details.
- Redon supplies containers `controls-host`, `status-region`, `featured-host`, `events-host`, `details-host`, and `map`. Dren loads `js/app.js` through the module script supplied by Redon and wires the modules without circular imports.
- Agree these interfaces before coding. Ahmad provides a small sample dataset early so the other four members can build without waiting for the network layer.

## Working together on GitHub

1. Redon invites the four teammates as repository collaborators after receiving their GitHub usernames. Teammates accept their invitations.
2. Each person works on the branch named in their individual task file and commits their own work under their own account.
3. Open a pull request into `main`; the assigned peer checks it. Redon coordinates merges after checks pass. Contributors resolve their own conflicts and defects.
4. Keep edits within owned files. Coordinate any necessary cross-file changes with that file's owner.
5. Keep prose explanations in Markdown. The assignment permits only authorship comments in code, requires all code to be claimed by a member, and requires each member to contribute and explain their contribution.

For JavaScript and CSS use `/* BEGIN Full Name. */` and `/* END Full Name. */`. In HTML use `<!-- BEGIN Full Name. -->` and `<!-- END Full Name. -->`. Use real authorship; do not label someone else's work as your own. Git history supplements the required code markers.

## Proposed internal milestones

| Date | Team milestone |
| --- | --- |
| Monday, November 30 | Confirm interfaces, collaborators, files, and branches |
| Wednesday, December 2, 20:00 | Each component works independently; open pull requests |
| Thursday, December 3, 20:00 | Integrate API, controls, map, list, details, and cards |
| Friday, December 4, 20:00 | Finish peer reviews and test mobile/tablet/desktop and failure cases |
| Saturday, December 5, 18:00 | Freeze final code; verify Pages; prepare ZIP and presentation |
| Sunday, December 6, 20:00 | Target submission with time to fix any upload or link issue |

The official deadline is Sunday, December 6, 2026, at 23:59. Follow the course's deadline timezone; the supplied brief does not specify one. Submission within the following 24 hours attracts a 25% penalty. Work submitted after Monday, December 7, at 23:59, or not duly submitted receives zero. The mandatory presentation date/time will be announced separately.

## Final acceptance and handoff

- All required components exist: Bootstrap 5 responsive navbar, time/magnitude filters, event display/list, group footer, severity labels/colors, high-magnitude cards, collapsible details, and a Leaflet map.
- The app fetches and parses real data; displays magnitude, location, readable time, depth, and coordinates; links to USGS event pages; and sorts by magnitude, depth, and time.
- All four time ranges and magnitude choices (all, 1.0+, 2.5+, 4.5+) work. The map, list, and cards show the same filtered data. Missing values do not crash the app.
- Loading, network failures, invalid inputs, and empty results have clear feedback. Test the final hosted version, including phone/tablet/desktop layouts.
- Each member sends Redon their merged code, test results, and a brief description of their contribution. Each prepares a short demo and can explain their code.
- Redon packages the exact final version into a ZIP, submits the full project through myCourses, and emails the working hosted link to `erogova@auk.org` before the deadline. Save submission and email confirmation. Publishing to GitHub alone does not complete the course submission.

Source: the supplied `CP - Assignment D.pdf`. This plan does not claim that the final application or course submission is complete.

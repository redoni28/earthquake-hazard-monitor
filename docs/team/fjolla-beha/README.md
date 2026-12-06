# Fjolla Beha - Event list and details

Group D: Earthquake & Natural Hazard Monitor

Branch: `feature/fjolla-events-cleanup`

Your files: `js/events.js` and `css/events.css`

Full team agreement: [Shared team plan](../../team-plan.md)

## Your responsibility

Build the main earthquake list/table and the details view. Turn the normalized data into a readable, responsive interface with selectable events, collapsible details, and links to the original USGS event pages.

## Tasks

- Export `renderEvents(events, { onSelect })` and render into `events-host`.
- Create a Bootstrap 5 responsive table or list showing magnitude, location, readable event time, and depth with units for every event. Show coordinates in the details view.
- Format event times clearly and display the timezone used. Keep valid zero values, including magnitude 0 and depth 0, visible rather than treating them as missing.
- Use Ahmad's `getSeverity()` helper and Redon's shared classes. Include text labels alongside yellow/orange/red/neutral indicators.
- Make each event selectable with a clear, keyboard-accessible action that calls `onSelect(event.id)`.
- Export `renderEventDetails(event)` and render into `details-host`. Include magnitude, place, readable time, depth in kilometers, latitude, longitude, and a valid USGS event-page link when supplied.
- Use a Bootstrap collapsible section for details, with matching trigger/panel IDs and correct expanded-state behavior.
- Provide useful fallbacks for missing fields and a clear empty list. Support clearing the panel when Dren passes `null` after a selection is removed.
- Render API text as text content rather than inserting untrusted strings as HTML. Do not generate broken USGS links when the URL is missing.
- Ensure repeated rendering does not duplicate event handlers. Keep larger datasets usable without freezing the interface.

## Integration handoff

Use Ahmad's sample and normalized field contract. Dren supplies the filtered, sorted array and owns application state; preserve that order and do not fetch data or sort again in your module. Use callbacks instead of importing `app.js`. Confirm shared styles and container IDs with Redon.

## Check your work

- Each required field displays accurately, including UTC time conversion, units, zero values, and missing-data fallbacks.
- Selecting an item opens the matching details; a map selection can open the same details through Dren's callback.
- Collapse/expand works and its controls remain keyboard-accessible.
- USGS links open the matching event; missing links are handled visibly.
- Long location names and narrow screens do not break the layout. Check phone, tablet, and desktop widths and a larger dataset.
- Text containing markup characters displays as text rather than executing or creating unintended HTML.

## Done means

Your list and details are merged, display live data, and work with map/card selections. Send test notes to Redon. Review Leanda's pull request for correct locations, filtered-marker updates, selection behavior, and map responsiveness.

Target effort: approximately 10 hours: 6 implementation, 2 integration/fixes, 1 peer review, and 1 presentation preparation. Open your pull request by Wednesday, December 2, 2026, at 20:00; finish integration by December 3 and review/fixes by December 4. These are proposed internal targets.

## Authorship and presentation

Wrap your JavaScript/CSS with `/* BEGIN Fjolla Beha. */` and `/* END Fjolla Beha. */`. The assignment allows no other code comments; put explanations in Markdown. Commit under your own account.

Prepare to explain DOM manipulation, event handlers, safe text rendering, readable dates, responsive tables/lists, and Bootstrap collapse behavior. Demonstrate list selection, collapsible details, and the USGS link.

Repository: https://github.com/redoni28/earthquake-hazard-monitor

Hosted site: https://redoni28.github.io/earthquake-hazard-monitor/

Official group deadline: Sunday, December 6, 2026, 23:59. Redon submits the final ZIP through myCourses and emails the hosted link.


## Your handoff notes

- **Actual implementation status:** Completed and tested. Simplified the earthquake event list and details view using Bootstrap 5.3 while preserving the existing functionality.
- **Files changed:** `js/events.js` and `css/events.css`.
- **Checks performed and results:**
  - `node --check js/events.js` — passed.
  - Bootstrap responsive events table — passed.
  - Maximum 200 displayed rows — passed (195 rows in the tested dataset).
  - Severity badges using Ahmad's `getSeverity()` — passed.
  - Event selection and matching details — passed.
  - Bootstrap collapse hide/show — passed.
  - Original USGS event link — passed.
  - Mobile horizontal table scrolling — passed.
- **Remaining issues or dependencies:** Final integration and team-wide phone/laptop testing. Cleanup PR still needs to be committed, pushed, and reviewed.
- **Pull request link:** Pending.
- **What I will demonstrate and explain:**
  1. How `renderEvents()` creates the responsive earthquake table.
  2. How Bootstrap classes handle table styling, badges, alerts, and list groups.
  3. How `getSeverity()` is imported from `api.js`.
  4. How `events.slice(0, 200)` limits displayed rows.
  5. How clicking View Details calls `onSelect(event.id)`.
  6. How `renderEventDetails()` displays earthquake information.
  7. How Bootstrap collapse hides and shows the details.
  8. How the USGS source link opens the original event page.
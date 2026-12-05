
# Leanda Berisha - Leaflet map and geographic interaction

Group D: Earthquake & Natural Hazard Monitor

Branch: `feature/leanda-map`

Refactoring branch: `feature/leanda-map-refactor`

Your files: `js/map.js` and `css/map.css`

Full team agreement: [Shared team plan](../../team-plan.md)

## Your responsibility

Build the interactive Leaflet map. Show earthquake locations accurately, keep markers synchronized with filters, and connect marker clicks and event selection to the details panel.

## Tasks

- Export `initMap({ onSelect })`, `updateMap(events)`, and `focusEvent(id)`.
- Initialize one Leaflet map inside the `map` container. Tell Redon which Leaflet CSS/JavaScript assets the page needs and confirm load order before integration.
- Add an HTTPS map tile layer and preserve the provider's required visible attribution.
- Use Ahmad's normalized latitude and longitude; check valid ranges and accept valid zero coordinates. Skip non-plottable coordinates without breaking other events.
- Plot the supplied events as circle markers or equivalent markers, using Ahmad's severity helper and Redon's shared category colors. Add readable magnitude/location information without relying on color alone.
- Show useful popups with magnitude, location, and readable time. Add an accessible details action or marker interaction that calls `onSelect(event.id)`.
- Keep a marker lookup by event ID. `focusEvent(id)` should focus/open the corresponding marker; handle unknown or non-plottable IDs without throwing.
- Replace the previous marker layer when filtered data changes. Prevent duplicates, fit sensible bounds, and handle one-marker and empty datasets gracefully.
- Make the map resize correctly on phones, tablets, desktops, and after layout changes. Give its container an explicit usable height.
- Handle unavailable tiles or Leaflet with clear map feedback while allowing the event list to remain usable. Keep large month-range datasets responsive; use an appropriate rendering strategy rather than silently omitting events.

## Integration handoff

Dren calls `initMap()` once and `updateMap()` when filtered data changes. Your module must not fetch or apply its own magnitude filters. Return selections through callbacks; Dren opens Fjolla's details. Agree shared colors with Redon and coordinate order with Ahmad. Use safe DOM text for API-supplied popup labels.

## Check your work

- Known coordinates appear in the correct part of the world; latitude/longitude are not swapped.
- Zero coordinates work and invalid/missing coordinates do not crash the map.
- Marker counts match the plottable events supplied after filtering; repeated updates create no duplicates.
- Marker selection opens the matching event details, and list/card selection focuses the right marker.
- Empty, one-event, and larger datasets remain usable. Map bounds and resize behavior work on phone/tablet/desktop widths.
- Tile failure shows helpful feedback; visible attribution remains intact on the hosted site.

## Done means

Your map is merged, works with live data and synchronized selection, and has been checked on Pages. Send test notes to Redon. Review Redon's page shell and featured cards for responsiveness, clear severity labels, working navigation, and complete group information.

Target effort: approximately 10 hours: 6 implementation, 2 integration/fixes, 1 peer review, and 1 presentation preparation. Open your pull request by Wednesday, December 2, 2026, at 20:00; finish integration by December 3 and review/fixes by December 4. These are proposed internal targets.

## Authorship and presentation

Wrap your code with `/* BEGIN Leanda Berisha. */` and `/* END Leanda Berisha. */`. The assignment allows no other code comments; put explanations in Markdown. Commit under your own account.

Prepare to explain map initialization, markers/layers, coordinates, bounds, callbacks, and update cleanup. Demonstrate marker selection and a filter changing the visible markers.

Repository: https://github.com/redoni28/earthquake-hazard-monitor

Hosted site: https://redoni28.github.io/earthquake-hazard-monitor/

Official group deadline: Sunday, December 6, 2026, 23:59. Redon submits the final ZIP through myCourses and emails the hosted link.

## Your handoff notes

### Actual implementation status

The map refactoring changes are completed locally.

- Imported `getSeverity` directly from `api.js`.
- Removed duplicate severity classification logic.
- Replaced the custom popup button with Bootstrap classes.
- Used `btn btn-success btn-sm w-100 mt-2` for the popup button.
- Used Bootstrap utilities for popup text and spacing.
- Removed redundant custom CSS.
- Retained marker handling, coordinate validation, popups, selection callbacks and responsive map sizing.
- Preserved the existing authorship markers.

### Files changed

- `js/map.js`
- `css/map.css`
- `docs/team/leanda-berisha/README.md`

### Checks performed and results

Testing date: December 4, 2026.

- Local HTTP server: Passed.
- Leaflet map initialization: Passed.
- OpenStreetMap tiles: Passed.
- Zoom controls displayed: Passed.
- Magnitude legend displayed: Passed.
- OpenStreetMap attribution displayed: Passed.
- Empty-state message displayed: Passed.
- Browser console: No visible JavaScript errors.
- Browser issues: None detected.
- Live earthquake markers: Pending.
- Popup and Bootstrap button: Pending.
- Filter synchronization: Pending.
- Mobile and tablet testing: Pending.

### Remaining issues or dependencies

The current main branch does not display live earthquake data in the local test. Full marker, popup and event selection testing will be performed after the team's live-data integration is merged.

Final testing on GitHub Pages is also pending.

### Pull request link

https://github.com/redoni28/earthquake-hazard-monitor/pull/6

### What I will demonstrate and explain

- How Leaflet initializes the interactive map.
- How latitude and longitude determine marker positions.
- How earthquake magnitude determines marker size.
- How the shared `getSeverity` function determines severity colors.
- How popups display earthquake information.
- How callbacks connect the map to the event details panel.
- How old markers are removed when filters change.
- How the map adjusts to different screen sizes.
- How Bootstrap reduces unnecessary custom CSS.

### Refactoring deadline

Saturday, December 5, 2026, at 12:00.

Final integration and testing before the team freeze at 18:00.

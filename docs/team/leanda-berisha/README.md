# Leanda Berisha - Leaflet map and geographic interaction

Group D: Earthquake & Natural Hazard Monitor

Branch: `feature/leanda-map`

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

Update this section in your own pull request. These fields are a template, not a completion record.

- Actual implementation status:
- Files changed:
- Checks performed and results:
- Remaining issues or dependencies:
- Pull request link:
- What I will demonstrate and explain:

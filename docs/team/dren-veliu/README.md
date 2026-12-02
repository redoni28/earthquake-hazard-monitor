# Dren Veliu - Filters, sorting, and application behavior

Group D: Earthquake & Natural Hazard Monitor

Branch: `feature/dren-controls`

Your files: `js/controls.js`, `js/app.js`, and `css/controls.css`

Full team agreement: [Shared team plan](../../team-plan.md)

## Your responsibility

Build the controls and connect the team's components. Own application state and user feedback so the table, map, featured cards, and details respond consistently to user actions. Other members remain responsible for defects inside their own modules.

## Tasks

- Create Bootstrap 5 controls inside `controls-host` for time period (hour/day/week/month), minimum magnitude (all/1.0+/2.5+/4.5+), sort field (magnitude/depth/time), and ascending/descending direction.
- Export `initControls({ onChange, onRetry })`. Supply `{ range, minMagnitude, sortBy, sortDirection }` to `onChange`. Validate the allowed values; explain invalid inputs through visible feedback.
- Export `setStatus({ state, message })` for `loading`, `ready`, `empty`, and `error`; render accessible status feedback inside `status-region` and provide retry after failures.
- In `app.js`, import Ahmad's data loader and the list, detail, map, and featured-card functions. Initialize the map once and register control/selection callbacks.
- Fetch when the time range changes; filter and sort the loaded array locally when magnitude or sort settings change. Avoid mutating the original dataset.
- Keep missing numeric values last in either sort direction. Include events with missing magnitude when showing all events; exclude them when a numeric magnitude threshold is selected.
- Use a request counter or equivalent mechanism so an older, slower request cannot overwrite the latest selected time range.
- Send the same resulting array to Fjolla's list, Leanda's map, and Redon's cards. Clear outdated selected details when the event disappears after filtering.
- Handle selection by event ID: open the details panel and focus the corresponding map marker where coordinates exist. A non-plottable event must still open its details.

## Integration handoff

Use the exact interfaces and field names in the team plan. Ask Ahmad for sample events immediately; wire components against those while he completes fetching. Confirm with Redon that the page loads `js/app.js` as a module and contains the agreed hosts. Tell each owner about failures within their component rather than absorbing all implementation work yourself.

## Check your work

- Every time range, threshold, sort field, and sort direction works, including magnitudes exactly 1.0, 2.5, and 4.5.
- Changing selections rapidly cannot display an older request's data.
- Loading, offline/server failure, retry, invalid values, and zero matching events have clear feedback and no uncaught errors.
- Map, list, and cards remain synchronized. Missing magnitude/depth sorts last.
- Controls fit phone/tablet/desktop layouts and work with keyboard navigation and labels.

## Done means

Your modules are merged and the app works end to end with real data. Provide integration results and review Fjolla's pull request for readable fields, selection behavior, collapsible details, safe rendering, and working USGS links.

Target effort: approximately 10 hours: 6 implementation, 2 integration/fixes, 1 peer review, and 1 presentation preparation. Open your pull request by Wednesday, December 2, 2026, at 20:00; finish integration by December 3 and review/fixes by December 4. These are proposed internal targets.

## Authorship and presentation

Wrap your code with `/* BEGIN Dren Veliu. */` and `/* END Dren Veliu. */`. The assignment allows no other code comments; put explanations in Markdown. Commit under your own account.

Prepare to explain event listeners, state, filtering, comparator functions, asynchronous request ordering, and the module callbacks. Demonstrate a filter, a sort, and error recovery.

Repository: https://github.com/redoni28/earthquake-hazard-monitor

Hosted site: https://redoni28.github.io/earthquake-hazard-monitor/

Official group deadline: Sunday, December 6, 2026, 23:59. Redon submits the final ZIP through myCourses and emails the hosted link.


## Your handoff notes

Update this section in your own pull request. These fields are a template, not a completion record.

- Actual implementation status: The controls, filtering, sorting, and selection logic are implemented. Full integration with the team’s modules is pending.
- Files changed:  `js/controls.js`, `js/app.js`, and `css/controls.css`.
- Checks performed and results: Browser checks passed for magnitude thresholds, sorting with missing values, rapid range changes, empty results, retry, and keyboard navigation. The checks used Redon’s layout and cards with test substitutes for the API, list, and map.
- Remaining issues or dependencies: Test the full app with Ahmad’s API, Fjolla’s list and details, and Leanda’s map using live USGS data.
- Pull request link:  https://github.com/redoni28/earthquake-hazard-monitor/pull/2
- What I will demonstrate and explain: Changing the time period fetches new data. Changing the minimum magnitude or sort order updates the loaded results locally. I’ll also demonstrate retry after a failed request.

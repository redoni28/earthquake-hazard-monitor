# Ahmad Salman - API and earthquake data

Group D: Earthquake & Natural Hazard Monitor

Branch: `feature/ahmad-api`

Your files: `js/api.js` and small data-check fixtures under `checks/ahmad/`

Full team agreement: [Shared team plan](../../team-plan.md)

## Your responsibility

Build the data layer that everyone else uses. Your scope includes fetching, GeoJSON parsing, normalization, data validation, and the shared severity helper. You do not need to add an extra natural-hazard API; the agreed first implementation uses USGS earthquake data.

## Tasks

- Verify the official USGS all-magnitude GeoJSON feeds for the past hour, day, week, and month.
- Export asynchronous `loadEarthquakes({ range })`, accepting `hour`, `day`, `week`, and `month`, and returning an array of normalized events.
- Use `fetch()` and check HTTP status before parsing JSON. Reject unsupported ranges, network failures, invalid JSON, and unexpected response structure with useful errors for Dren to display.
- Preserve the event ID, magnitude, place, UTC epoch time in milliseconds, depth in kilometers, coordinates, and HTTPS USGS event URL.
- Correctly convert GeoJSON coordinate order: longitude, latitude, depth. Use the shared field names from the team plan.
- Handle missing magnitude/depth/location without crashing. Use `null` for missing numeric values and coordinates, and a location fallback. Return `[]` for a valid empty dataset. Skip unusable records without an ID or valid time.
- Export `getSeverity(magnitude)` using the team's thresholds: below 2.5 = mild; 2.5 to below 4.5 = moderate; 4.5+ = severe; missing = unknown.
- Provide a small sample dataset early, including missing values and an event without plottable coordinates, so teammates can work in parallel.

## Integration handoff

Give Dren the exported functions, accepted range values, sample data, and example error outcomes. Return all magnitudes for the selected period; Dren owns magnitude filtering and sorting. Fjolla, Leanda, and Redon consume the same normalized event objects, so confirm the field contract with them before changing it.

## Check your work

- All four time ranges return usable arrays when the network works.
- Known coordinates retain the correct longitude/latitude/depth order.
- Empty `features` returns an empty array; malformed payloads and failed requests produce errors.
- Missing numeric fields are not silently converted to zero. Severity boundaries 2.5 and 4.5 are correct.
- The browser can fetch the chosen HTTPS endpoints from the actual Pages site.

## Done means

Your code is merged; the integrated app receives real data for all four periods; your checks cover success, missing values, empty results, and failures; and you have supplied test notes. Review Dren's pull request for correct range selection, filtering, sorting, and stale-request handling.

Target effort: approximately 10 hours: 6 implementation, 2 integration/fixes, 1 peer review, and 1 presentation preparation. Open your pull request by Wednesday, December 2, 2026, at 20:00; finish integration by December 3 and review/fixes by December 4. These are proposed internal targets.

## Authorship and presentation

Wrap every code section you author with `/* BEGIN Ahmad Salman. */` and `/* END Ahmad Salman. */`. The assignment allows no other code comments. Put explanations in Markdown. Commit your own changes under your own GitHub account.

Prepare to explain `fetch()`, asynchronous requests, JSON parsing, GeoJSON coordinate order, missing values, and your error-handling decisions. Demonstrate one successful load and one failed request.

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

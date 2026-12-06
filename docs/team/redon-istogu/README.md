# Redon Istogu - Page layout, featured cards, and release

Group D: Earthquake & Natural Hazard Monitor

Role: Group leader

Branch: `feature/redon-layout`

Your files: `index.html`, `css/site.css`, `js/featured.js`, and `README.md`

Full team agreement: [Shared team plan](../../team-plan.md)

## Your responsibility

Build the Bootstrap page shell and high-magnitude event cards, then coordinate publishing and submission. Your coding scope is smaller than the other members' to allow time for the group leader's release work. Each teammate remains responsible for their own code, tests, and defect fixes.

## Coding tasks

- Build `index.html` with Bootstrap 5, a responsive navigation bar, main content sections, and a footer listing Ahmad Salman, Dren Veliu, Fjolla Beha, Leanda Berisha, and Redon Istogu as Group D.
- Supply the agreed containers: `controls-host`, `status-region`, `featured-host`, `events-host`, `details-host`, and `map`.
- Load Bootstrap's JavaScript bundle for collapse behavior, the Leaflet assets requested by Leanda, all component stylesheets, and `js/app.js` as a module. Use HTTPS external assets and relative local paths for Pages.
- Own shared spacing, typography, focus styles, and responsive layout in `site.css`. Define shared mild/moderate/severe/unknown classes using yellow/orange/red/neutral plus readable labels and a legend.
- Export `renderFeaturedEvents(events, { onSelect })` from `featured.js`. Render up to three highest-magnitude events from the supplied filtered array, with location, readable time, and an event-ID selection callback. Copy before ranking so the table's selected sort order remains intact.
- Handle empty results and missing magnitudes. Label severity as a display category rather than presenting it as an official safety assessment.
- Update `README.md` with setup/run instructions, module ownership, API and library sources, project links, and the team's final contribution summary.

## Coordination, publishing, and submission

- Collect teammates' GitHub usernames, invite them as collaborators, and confirm each accepts. They should use their own accounts and branches.
- Agree interfaces early, coordinate the review cycle in the team plan, and merge reviewed pull requests. Ask module owners to fix their own defects.
- Keep GitHub Pages publishing from `main` and `/(root)`. Redon's layout and featured-card renderer have been merged and published. Publish the integrated application after the other modules are reviewed and merged, and verify the deployment succeeds.
- Test the actual Pages URL with the team: real API data, map, all filters/sorts, cards, details, USGS links, mobile/tablet/desktop layout, and failure/empty states.
- Confirm all code has real authorship markers, no other code comments, and contributions from all five members. Ask everyone for their test results and presentation notes.
- Freeze the final version, record its commit, and prepare a ZIP containing the complete final HTML/CSS/JS/assets and any files needed to run it. Ensure the ZIP matches the published version.
- Submit the final project ZIP through myCourses and email the working hosted link to `erogova@auk.org` before Sunday, December 6, 2026, at 23:59. Save both confirmations. These are assigned actions still to be completed, not a claim that submission has happened.

## Check your work and finish

Check responsive navigation, all five names in the footer, visible severity labels, feature-card selection, correct asset loading under the repository subpath, and a clean browser console. Review Ahmad's pull request for coordinate order, missing values, all four time ranges, and useful failure handling.

Target effort: approximately 10 hours: 4 implementation, 2 publishing/submission coordination, 2 integration/fixes, 1 peer review, and 1 presentation preparation. Open your layout/card pull request by Wednesday, December 2, 2026, at 20:00; integrate by December 3; complete reviews/testing by December 4; freeze by December 5 at 18:00. Target submission is December 6 at 20:00, ahead of the official 23:59 deadline. These are proposed internal targets.

## Authorship and presentation

Use `<!-- BEGIN Redon Istogu. -->` and `<!-- END Redon Istogu. -->` around your HTML, and `/* BEGIN Redon Istogu. */` and `/* END Redon Istogu. */` around your JavaScript/CSS. The assignment allows no other code comments; keep explanations in Markdown. Preserve teammates' authorship when merging.

Prepare to explain Bootstrap breakpoints, page structure, featured-card DOM updates, relative paths, and GitHub Pages deployment. Coordinate a short group demo in which each member explains their own code. The mandatory presentation date/time will be announced separately.

Repository: https://github.com/redoni28/earthquake-hazard-monitor

Hosted site: https://redoni28.github.io/earthquake-hazard-monitor/


## Your handoff notes

- Actual implementation status: Complete. The Bootstrap 5 page shell (navbar, hero, monitor layout, legend, about section, footer with all five members), shared severity styles, and the featured cards are merged and published.
- Files changed: `index.html`, `css/site.css`, `js/featured.js`, `README.md`, the team documents, and the one-line `initMap` call in `js/app.js`.
- Checks performed and results: On the hosted site (December 6, 2026) with live USGS data: all four time periods, the magnitude filters and sorting, selection from the map, table and featured cards, collapsible details, the USGS event link, error and retry with the network blocked, the mobile navbar and a 375 px phone layout with no horizontal page scroll. The browser console showed no errors.
- Remaining issues or dependencies: Submit the final ZIP through myCourses and email the hosted link before the deadline.
- Pull request link: https://github.com/redoni28/earthquake-hazard-monitor/pull/5 and https://github.com/redoni28/earthquake-hazard-monitor/pull/10
- What I will demonstrate and explain: Bootstrap breakpoints and the responsive layout, how `renderFeaturedEvents()` copies and ranks the filtered events to build the three cards, relative paths for GitHub Pages, and the deployment from `main`.

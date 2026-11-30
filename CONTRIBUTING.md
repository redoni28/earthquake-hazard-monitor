# Working together - Group D

We are building one application in one repository. Use a feature branch for your work, then open a pull request into `main`. Pull requests let the team review and discuss changes before merging: [GitHub's pull request guide](https://docs.github.com/en/pull-requests/get-started/about-pull-requests).

## Where everyone works

| Member | Task and handoff folder | Application files | Branch |
| --- | --- | --- | --- |
| Ahmad Salman | [Ahmad's task](docs/team/ahmad-salman/README.md) | `js/api.js` | `feature/ahmad-api` |
| Dren Veliu | [Dren's task](docs/team/dren-veliu/README.md) | `js/app.js`, `js/controls.js`, `css/controls.css` | `feature/dren-controls` |
| Fjolla Beha | [Fjolla's task](docs/team/fjolla-beha/README.md) | `js/events.js`, `css/events.css` | `feature/fjolla-events` |
| Leanda Berisha | [Leanda's task](docs/team/leanda-berisha/README.md) | `js/map.js`, `css/map.css` | `feature/leanda-map` |
| Redon Istogu | [Redon's task](docs/team/redon-istogu/README.md) | `index.html`, `css/site.css`, `js/featured.js`, `README.md` | `feature/redon-layout` |

The `docs/team/` folders hold instructions and each person's handoff notes. Runtime code goes in the shared `js/` and `css/` folders shown above. Create your assigned missing files when implementing your feature. Do not create separate copies of the whole website inside your personal folder.

Read the [shared team plan and module interfaces](docs/team-plan.md) before coding. All members should use their own GitHub accounts and Git commit identities. Redon invites each member's actual GitHub username as a collaborator; the existence of a folder or branch does not grant access.

## Start your work

1. Clone the repository and open that folder in your editor.
2. Fetch the current branches: `git fetch origin`.
3. If your branch already exists on GitHub, use `git switch --track origin/YOUR-BRANCH` on your first checkout. If it already exists locally, use `git switch YOUR-BRANCH`. If no such branch exists, start from an up-to-date `main` and create it with `git switch -c YOUR-BRANCH`.
4. Implement in your assigned files. Coordinate changes to shared files with their owner. Dren's existing `feature/dren-controls` branch should be used rather than replaced.
5. Serve the project over HTTP with VS Code Live Server or `python -m http.server 8000`, then open `http://localhost:8000/`.

Replace `YOUR-BRANCH` with your exact branch from the table. Do not type it literally. Check `git status` before switching branches; commit or otherwise preserve unfinished work first.

## Commit and share

Stage the specific files you changed, create a descriptive commit, and push your feature branch with `git push -u origin YOUR-BRANCH`. Avoid uploading duplicate folders or repeatedly replacing files through the GitHub web uploader.

When `main` changes, save your work, fetch, and merge `origin/main` into your feature branch. Resolve conflicts with the affected file's owner. Do not force-push or overwrite another member's branch to resolve a conflict.

Open a pull request with base `main` and your feature branch as the comparison. Include actual checks, remaining dependencies, and completed handoff notes. Use a draft while your feature depends on unfinished modules. Do not claim that a placeholder or sample-data demo is a working live-data feature.

## Review and integrate

| Contributor | Assigned peer reviewer |
| --- | --- |
| Ahmad | Redon |
| Dren | Ahmad |
| Fjolla | Dren |
| Leanda | Fjolla |
| Redon | Leanda |

The peer checks the feature and records feedback. Redon coordinates merging after review and relevant checks. Each contributor fixes their own module's defects and explains their code. Use the exact callbacks and normalized field names in the shared plan; discuss an interface change before implementing it.

Suggested integration order: data contract/sample events first; components can then be built in parallel; Dren wires the reviewed API, controls, list, map, and cards together. Redon updates the page's module entry and component stylesheet links when those files are available.

## Before a feature reaches main

- Check the feature's normal behavior and relevant missing-data/error/empty cases.
- Check the affected view on phone, tablet, and desktop widths.
- Keep every line of team-authored code inside the correct BEGIN/END authorship markers. The brief permits no other code comments; write explanations in Markdown.
- Update your handoff notes with what you actually implemented and checked.

`main` is the shared release branch. GitHub Pages publishes it, so merging there changes the live site. After the final integration, the team checks the hosted version, freezes a commit, and Redon creates the matching final ZIP for myCourses and emails the hosted link before the deadline. A feature-branch push is not a course submission.

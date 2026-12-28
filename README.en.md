# DarkSwordman999 — engineering portfolio

A responsive bilingual terminal-inspired portfolio with high-contrast red/black dark and monochrome light themes, animated nickname, an interactive skill-cluster graph, search and project details.

Daily GitHub Actions builds pull only public repositories, languages, topics and public metadata, then deploy a static artifact to GitHub Pages without generated commits. The browser refreshes public metadata with a snapshot/cache fallback; no token reaches the client. New public projects enter the gallery automatically. Forks, archived projects, the profile/site repositories and all course labs and basic Yandex Practicum exercises are excluded. Graph edges derive from real languages and topics.

`data/featured.json` optionally supplies translated project descriptions, demos and screenshot paths. It is not required for automatic discovery.

Projects with genuine screenshots from their public repositories precede projects without images. The terminal runs only whitelisted local display commands, not arbitrary code. Skill nodes expose associated repositories; the graph supports dragging, zoom and a cards view. JetBrains Mono and Roboto Flex fonts are bundled with their SIL OFL licenses.

Run locally with `python -m http.server 8000`. Use `python scripts/sync.py --offline` to build from the included verified snapshot, or install Pillow and run `python scripts/sync.py` to refresh public data in `dist/`.

[Русский](README.md) · [Portfolio](https://darkswordman999.github.io/)

New public repositories are discovered automatically. To opt in to a polished bilingual showcase without editing this site, add the `portfolio-showcase` topic and a data-only `docs/portfolio.json` containing the fields described in the Russian README, including optional project-local preview and evidence paths. Existing curated entries take precedence. The build validates the manifest and imports the public preview; it never executes repository metadata.

Fork exception: only the verified MathBridge contribution, explicitly curated. Other forks remain hidden.

The terminal tree command and project tree view expose the collapsible profile README hierarchy. Daily Pages builds refresh categories; new public repositories appear on live API refresh without site edits. Search and filters work in both views.

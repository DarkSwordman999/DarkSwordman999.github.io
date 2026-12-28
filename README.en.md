# DarkSwordman999 — engineering portfolio

A responsive bilingual portfolio with an interactive project/skill graph, searchable repositories, categories and project details.

Daily GitHub Actions builds pull only public repositories, languages, topics and public metadata, then deploy a static artifact to GitHub Pages without generated commits. The browser refreshes public metadata with a snapshot/cache fallback; no token reaches the client. New public projects enter the gallery automatically. Forks, archived projects, the profile/site repositories and labs 1–5 are excluded. Graph edges derive from real languages and topics.

`data/featured.json` optionally supplies translated project descriptions, demos and screenshot paths. It is not required for automatic discovery.

Run locally with `python -m http.server 8000`. Use `python scripts/sync.py --offline` to build from the included verified snapshot, or install Pillow and run `python scripts/sync.py` to refresh public data in `dist/`.

[Русский](README.md) · [Portfolio](https://darkswordman999.github.io/)

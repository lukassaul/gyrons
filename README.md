# gyrons.org

Source for gyrons.org: subspace kinetics for the curious.

- Pages are plain HTML at the root; shared style and script live in `assets/`.
- To change the menu, edit `NAV` at the top of `assets/site.js`.
- Page bodies live in `tools/pages/`; run `python3 tools/wrap.py` to rebuild the root pages with the shared head and footer.
- Old papers go in `archive/meno/` or `archive/papers/`; the Archive page lists them automatically.

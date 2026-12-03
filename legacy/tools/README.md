# Legacy extraction tools

Python helpers (BeautifulSoup 4) that turn the captured WordPress HTML in `legacy/raw/` (+ Elementor CSS in `legacy/css/`) into the JSON in `src/content/`. Run them with an isolated interpreter, e.g. `python3 -I legacy/tools/extract_posts.py benefit,allied` (needs `bs4`). `ROOT` in `common.py` is the project path.

| Script | Does |
|---|---|
| `extract_products.py` | Loans + savings → `src/content/products/*.json` (price table, matrix, back link) |
| `extract_posts.py <kinds>` | benefit / allied / branch / news → `src/content/posts/*.json` (Elementor block list) |
| `accents.py` | Per-post colours from the Elementor CSS → `accent` |
| `backdrops.py` | Product backdrop photo → `backdrop` |
| `archive_cards.py <cats>` | Archive card title + excerpt (verbatim) from `legacy/raw/category__*.html` |
| `verbatim.py live.html new.html` | Word-level diff of `<main>` text (the per-page verbatim check) |
| `outline.py` | Widget outline of a captured page |

Note: re-running `extract_products.py` overwrites manual fields (`heroTitle` on paid-up-share-capital, `brokenImageOnLive`); re-run `accents.py` + `backdrops.py` afterwards and re-check with `git diff`.

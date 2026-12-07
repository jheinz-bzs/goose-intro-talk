# goose-cms: data reference for the slides

Everything the cms* scenes cite, with sources and caveats, so the deck can be edited without the cms or cms-bench repos.

## Setup

- **Benchmark site:** one fictional marketing site, Quillfern: pages, a blog, search, a contact form, and a pricing estimator with a JSON API.
- **The six builds:** goose-cms, WordPress 7.1, Drupal 11.4, Wagtail 8.1, Payload 3.94 and Umbraco 17.8. Kentico is not included because it needs a license.
- **Environment:** SQLite, production mode, one site running at a time, on an Apple M5 (10 CPUs, 32 GB).
- **Tools:** `oha`/autocannon for load, Playwright for page weight, Lighthouse for scores, plus an external RSS sampler for memory.
- **Runs:**
  - goose-cms 1.26 was measured on 2026-12-02.
  - The other five come from the 2026-11-20/21 run.
  - A reverse-order drift check moved p50 by under 5% for every CMS.

## Numbers

goose-cms is ranked against the best of the other five. "#2" means the best other CMS.

| Metric | goose-cms | #2 (who) | Lead | Others |
|---|---|---|---|---|
| Home page, c=32 (req/s) | 111,488 | 20,439 (Umbraco) | 5.5x | Drupal 2,418*, Wagtail 169, WordPress 150, Payload 65 |
| Home p50 at c=1 (ms) | 0.046 | 0.33 (Umbraco) | 7x | Drupal 3.6, Wagtail 11.6, Payload 17.7, WordPress 33 |
| Idle memory (MB) | 29 (28.7) | 107 (Drupal) | 3.7x less | WordPress 204, Wagtail 236, Payload 437, Umbraco 576 |
| Peak memory under load (MB) | ~31 | 107 (Drupal) | 3.5x less | Umbraco 578, Payload 528 |
| Start to first page (s) | 0.58 | 0.65 (Drupal) | 12% | WordPress 0.78, Wagtail 1.37, Payload 1.49, Umbraco 2.4 |
| Search, c=32 (req/s) | 57,965 | 12,672 (Umbraco) | 4.6x | Drupal 2,449 (page cache), others under 220 |
| Pricing with query, c=32 | 63,641 | 35,958 (Umbraco) | 1.8x | |
| JSON API, c=32 | 103,177 | 69,684 (Umbraco) | 1.5x | |
| Folder size (MB) | 29 | 123 (WordPress) | 4.2x smaller | Wagtail 188, Drupal 205, Umbraco 432, Payload 1,370 |
| Editor rating (1 to 5) | 4 | 3.5 (Wagtail) | | the rest 3 |

\* Drupal's 2,418 is a lower bound: it reset 351k connections under load.

### Where goose-cms loses or ties

These are on the tradeoff slide. Don't hide them.

| Metric | goose-cms | Best | Notes |
|---|---|---|---|
| Template change to visible (s) | ~7 (7.05, 3 runs) | WordPress 0.1 | Wagtail 1.5, Drupal 2, Umbraco 8, Payload 27. goose-cms used to take ~80 s (gweb 1.8.6), and the split compile brought it to 7 s. In `gweb dev` it is about 3 s. |
| Clean setup (s) | 103 | WordPress 8 | This is the worst of the six (Payload is 58). Most of it is one-time tool builds; the app's own first build is 41 s. |
| Custom feature, agent time | ~12 min | WordPress ~1 min | The agent times are rough, and each agent already knew its own build. |
| Home page weight (KB) | 22 | Wagtail 17 | Everyone except Payload (147 KB, 102 KB of JS) lands between 17 and 28 KB. |
| Lighthouse | 100 perf | all 100 | Accessibility is 98 to 100 everywhere, so Lighthouse doesn't separate the CMSes. Don't chart it. |

### Search slides (their own November runs, not the cms-bench run)

- **Profile slide:** searches per second at each step.
  - SQLite FTS5: 6,870/s.
  - goose-search: 8,030/s.
  - Adding the menu cache: 24,622/s.
  - Adding results in the index: 48,423/s.
- **Profile slide setup:** 4 workers and one repeated query; with 60 different queries it does 44,814/s.
- **Where the time went:** search took 1 µs of a 150 µs page.
- **Tuning slide:**

  | Change | Before | After | Gain |
  |---|---|---|---|
  | Lookup (queries/s) | 764k | 1.09M | 1.4x |
  | Postings size | 159 MB | 127 MB | 20% smaller |
  | Skip blocks (blocks read) | 782 | 6 | 130x |
  | Prefix query | 6.0 ms | 1.7 ms | 3.5x |
  | NEON unpacking | 45 ns | 15 ns | 3x |
  | Date range | 1,013 µs | 8 µs | 127x |

## How to present it

- **Lead with the multiple over #2, not over the slowest.** "5.5x faster than Umbraco" survives scrutiny; "1,700x faster than Payload" invites eye-rolls.
- **Say small leads plainly.** Startup is 12% ahead of Drupal, so say "Drupal is close". Don't round it up to "fastest by far".
- **Round for the slide, keep exact values in the notes.** For example, 29 MB on screen and 28.7 in the notes.
- **Scale bar charts to the max, starting at 0.** No log scales. When goose-cms dwarfs the rest, label the tiny bars with their values.
- **Highlight goose-cms, keep the others neutral (`K.next`).** It is `C.cyan` where it wins (cmsbench) and `C.pink` on the tradeoff slide, so a loss doesn't read as a win. Lead callouts are cyan.
- **Footnote the dates and versions** (goose-cms 1.26, measured 2026-12-02). The data is from two runs, so each source tip says which.
- **Keep the tradeoffs.** Build time and setup are where goose-cms is slower: they're compiled, everything else is interpreted or JIT. Owning that makes the wins credible.

## Claims that need a rerun before changing

- **Editor score (4/5):** from the November agent-driven editor tasks. They were not rerun on 1.26.
- **Search slide numbers:** from separate goose-search benchmarks.
- **Search c=32 on the cms-bench site:** this changed a lot. It was 6,333 on 1.19 and is 57,965 on 1.26. Use only the 1.26 number.
- **"Wrong field name is a build error":** verified with gweb `test/devbuild.sh` (`Props has no field "bdy"`).

## Sources (on the author's machine)

- `~/Documents/goose/cms-bench/REPORT.md`: the summary across all six.
- `~/Documents/goose/cms-bench/bench/summary.md`: full tables.
- `~/Documents/goose/cms-bench/bench/results/goose-v1.26.json`, `mempass.log` and `run-v1.26.log`: the latest goose-cms run.
- `~/Documents/goose/cms-bench/<cms>/results/`: per-CMS build, editor and developer-experience data.

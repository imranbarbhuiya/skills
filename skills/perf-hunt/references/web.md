# Web and delivery

Record a fresh visitor, a signed-in reload and a second navigation in a production build. Keep the network initiator, priority, transferred size and start time alongside the performance trace. Capture the page after load too. Background downloads can dwarf the initial HTML.

## First screen

| Symptom | Change to try | Evidence to collect |
| --- | --- | --- |
| An anonymous page downloads admin, chat or map code | Walk from the offending chunk back to the first shared import. Split the small navigation component from its console. Separate constants from runtime schema construction and phone metadata. Import glyphs by file or draw static art on the server. | Compare the actual chunks requested by unrelated routes. A second import can defeat a dynamic split. |
| Every page carries the entire language catalogue | Compile messages ahead of time. Attach the messages each client module uses to that module. Check whether HTML and the hydration payload both contain the catalogue. | Compare compressed HTML and script bytes across locales. Exercise plurals, dynamic keys and fallback languages. |
| CSS grows with every new feature | Check shared layout imports, global utility generation and chunk merging separately. Scope feature utilities and effects to route entry points. Keep shared rules in a stable order. | Compare first-load styles per route and after navigating between features. Check specificity, theme changes and flashes of unstyled content. |
| Optional SDKs execute before input works | Eliminate disabled integrations at build time. Load enabled analytics and tracing after the critical render where permitted. Keep a small early error buffer if required. | Trace evaluation time and verify early errors still arrive. Check that a disabled build makes no SDK request. |
| The largest picture starts late | Put the real leading image and its dimensions in initial markup. Prioritize that image. Defer carousels, screenshots and distant maps until near the viewport. | Inspect discovery time, selected source, priority, layout shift and the actual largest-contentful-paint element at phone and desktop widths. |
| Tiny pictures cost as much as full previews | Generate tile, grid and preview sizes. Use accurate responsive sizes, pixel density and format negotiation. Resize large uploads before transfer where originals can be discarded. | Compare transferred and decoded size, orientation, transparency, zoom quality and full-size access. Keep all items and counts. |
| Fonts compete with the hero | Preload the common subset only. Load decorative families with the feature. Serve additional scripts as needed. | Check requests and text reflow with accented names, non-Latin text and slow font loading. |
| A panel jumps when data comes in | Reserve the final geometry of the image, controls and rows. Match skeleton lines, gaps and breakpoints. | Inspect layout-shift sources through hydration, late data and empty results. |

## Data and navigation

| Symptom | Change to try | Evidence to collect |
| --- | --- | --- |
| A server render finishes, then the browser starts the real work | Fetch independent above-fold reads together. Seed the exact client keys and freshness metadata. Stream slow sections behind separate boundaries. If boot starts before app JS, hand its promise to the matching read once. | Count server and browser calls together. Try an expired session, guest, deep link, different scope and an unavailable dependency. |
| One server render repeats the same GET | Inspect deduplication keys, object identity and per-call abort signals. Share a request-scoped promise with a bounded deadline. | Instrument the origin. A timeout option can change framework deduplication. Check cancellation and isolation between users. |
| Every read sends OPTIONS first | Identify the header that triggers it, including trace headers. Remove unused headers on eligible requests or use an existing same-origin gateway. Retain required credentials and scope. | Count preflights in a fresh browser. Check routing, cookie scope, cross-origin policy and tracing. |
| Prefetch steals bandwidth or the first click feels slow | Warm frequent destinations after the current screen settles. Trigger less likely links on focus, hover or press. For a picker, warm the chunk when its trigger appears. | Measure unused bytes and time from click to usable destination. Include touch and keyboard users. |
| A screen renders repeatedly without navigation | Separate router, prefetch and service-worker requests by initiator. Ignore duplicate history writes, sheet state and filter steps when maintaining an offline copy. Deduplicate by the true document identity and freshness. | Count renders for first visit, repeat visit, Back and filter changes. Test offline recovery and account switch. |
| Install downloads the whole site | Precache the offline fallback and cache versioned resources as used. Make the worker script revalidate. | Inspect the worker the edge actually returns, its age and install traffic. Check upgrade from an old worker and offline navigation. |
| A stream or image loses its saving in transit | Precompress stable assets once. Pick the smallest accepted variant. For dynamic streams measure flush latency. Skip already compressed binaries. Persist expensive image derivatives across deploys where useful. | Check variant selection, cache keys, first token, total bytes and build time. Drop generated variants never served. |

## Interaction and background work

- **Input waits for hydration.** Record a tap while cards hydrate under CPU throttling. Isolate the controls, split expensive subtrees into independent boundaries and defer nonurgent store updates. Measure both the selected state and the finished list. Preserve rollback if a write fails.
- **Opening a sheet restyles the page.** Inspect the number of affected nodes. Move broad root-level `:has()` checks into explicit state near the consumer and narrow universal sibling selectors. Avoid duplicate layout reads for competing scroll locks. Test streamed markup, hidden history entries, focus return, Escape and scroll restoration.
- **Long lists paint invisible items.** Try containment with a realistic intrinsic size for document rows. Window truly large collections. Delay complex map marks until visible. Check scroll anchoring, find-in-page, keyboard navigation and restored position.
- **A lazy split breaks recovery.** Simulate a missing chunk. Keep account cleanup and the basic error fallback available without a new fetch. Preserve mounted state across close and reopen when a form or transition relies on it.
- **An extension keeps burning CPU.** Prune irrelevant DOM subtrees, compare extracted content before reprocessing, ignore observer feedback and skip writes for untouched tabs. Disconnect observers and timers on navigation. Test a noisy single-page app where visible text stays unchanged, then change one real field.

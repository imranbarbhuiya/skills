# Data and services

Trace one request with a typical test account and one with a long history. Record pool wait, statement count, repeated query shapes, rows examined and returned, application CPU and payload size. Use a disposable development dataset. For recorded traffic compare deltas over the same interval, subtract background noise where measurable and distinguish cumulative statistics from the current build.

## Too many round trips

| Tell | Intervention | Check |
| --- | --- | --- |
| A badge calls the full list builder | Share the eligibility predicate. Count in the database before enrichment, grouping by tab or category in one pass. | Diff counts against actual listings for blocked, private, empty and duplicate joins. |
| Query count rises with cards, authors or groups | Collect distinct keys, bulk read the needed fields and group by parent. Fold related aggregates into one statement. Aggregate separate one-to-many relations before joining to avoid multiplying money or counts. | Compare one item with a full page. Check nulls, repeated IDs, order, rounding and items with no children. |
| Sibling resolvers each read the viewer or flags | Share a request-scoped context or in-flight promise. Include the scope that changes the answer. Reuse a sibling's existing result. Start independent reads together within the pool budget. | Test concurrent cold reads, rejection, a write followed by a read and two users in parallel. Discard failed fills. |
| One point triggers several location lookups | Combine related nearest or containment probes into one query while keeping separate indexable predicates. Resolve repeated reference IDs in bulk. | Check boundaries, missing levels and deterministic nearest ties. Count statements per imported point. |
| An external lookup repeats for unseen items | Select the requested day or page before enrichment. Skip branches that never consume it. Batch only supported lookups. | Count upstream calls for the full view, summary and empty case. Check data retention constraints before adding a cache. |
| One write loops over recipients | Insert in batches, acquire locks in a consistent order and pipeline independent cache operations. Queue optional analytics with bounded retries if delivery semantics allow. | Check concurrent updates, deduplication, transaction rollback, retries and notification recipients. |

## Too much work per query

Inspect the actual plan on representative cardinalities and skew. Compare estimates, rows removed, loops, sort, buffers and time. Check parameterized plans if the app prepares statements. Express schema changes as reversible migration files using the project's tooling. Exercise the migration and rollback on the disposable database and compare the plans and results at each step.

| Tell | Intervention | Check |
| --- | --- | --- |
| Tiny result scans a whole catalogue | Drive the join from the reader's small set. Split an OR into indexable branches where equivalent. Skip impossible probes when the join key is null. | Compare the full ordered output, including overlaps, nulls and profiles with no activity. |
| Newest-first page sorts every match | In the migration, model an index matching equality keys, sort expression, direction and a stable tie-breaker. Consider a partial predicate for a small active subset. | Compare first, tied and deep pages. For expression indexes prove timezone, precision and immutability assumptions. |
| Functions hide an indexed column | Query stored search vectors, matching expressions or generated keys. For spatial work, narrow on the indexed point or bounding region before exact distance or display transforms. | Inspect candidate count and exact matches at the boundary. Keep location disclosure rules intact. |
| Deletes or sparse jobs drag | Check referencing foreign keys and pending-state filters. Compare schema variants with partial indexes for non-null or unfinished rows. Before omitting a suspected duplicate in a migration, verify constraints and other workloads. | Measure write cost, index size and representative plans. A new index on a tiny table may have no measurable effect. |
| A periodic job scans unchanged rows | Track processed revision or time in the same transaction as the output. Index pending rows. Handle backfill, edits during processing, deletions, relisting and model changes. | Compare old and new pending sets through the full lifecycle. Keep the scan if the marker would require fragile invalidation for a cheap job. |
| RAM rises with collection size | Push filters, projection, sorting, grouping and pagination into storage. Carry a stable cursor and IDs between screens. Bound cleanup batches by the child rows actually modified. | Measure deep-page cost, serialized session size, warm repeats and concurrent changes. Decide whether users require snapshot semantics. |
| Database time is low but the process stalls | Omit large geometry and search metadata from broad reads. Group once by year or owner. Profile native decoding against per-byte loops. | Compare CPU profiles, heap and malformed inputs. Some native hex decoders accept truncated data unless validated first. |

## Bursts, cold starts and caches

- **Fast SQL, slow first request after idle.** Separate checkout, new connection setup, first plan and steady-state execution. Reproduce connection retirement locally. If it explains the delay, implement bounded prewarming and staggered replacement in the application's pool initialization code. Test idle cost and readiness with a slow test database. Calculate the aggregate connection budget from the configured replica count.
- **Identical global data rebuilt per user.** Key immutable counts, shapes and reference lookups by release. Cache a filled result and coalesce concurrent misses. For data allowed to be stale, serve it during refresh, then make readers wait after a known mutation. Test failure and a late old fill racing a new revision.
- **Repeat downloads dominate.** Use validators for eligible reads. Bound the body cache per entry and in total. Key by identity and representation, clear on account changes and recover when a 304 has no matching body. Keep private reads private. Reserve immutable caching for immutable names. Measure server CPU separately from wire bytes.
- **Realtime bursts refetch everything.** Put authoritative deltas on the event where possible. Batch subscription setup. Coalesce invalidations, refresh the newest page and reconcile older pages on reconnect. Gate polls by focus where safe. Test gaps, duplicates, multiple devices, unread counts, permissions and a stale socket before removing any refresh.
- **A rare slow event blocks unrelated users.** Measure enqueue-to-start separately from service time. Serialize only events sharing the actual ordering key, such as a user or session. Bound total concurrency. Test overlapping keys, cancellation and fairness for short jobs behind large ones.
- **Optional work delays every answer.** Give it a deadline and an explicit fallback such as lexical results while a vector warms. Bound the remaining work and share repeated misses. Verify timeout, unavailable service and recovery separately. Never turn a failed authorization check into a successful fallback.

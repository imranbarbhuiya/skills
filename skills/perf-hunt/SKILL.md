---
name: perf-hunt
description: Find performance bottlenecks, implement improvements locally, verify speed and correctness in development, and report measured results. Use for a performance pass across a project or to speed up a specific flow, reduce resource use or bundle size, or improve build and test times.
---

# Performance hunt

Run the whole performance pass yourself. A bare `/perf-hunt` means choose the workloads, establish baselines, fix the biggest bottlenecks, verify the changes and report what improved. Keep going after the first finding or patch. Do not hand routine profiling, implementation or verification back to the user.

Respect a narrower request. If the user asks only for an explanation, an audit or a plan, investigate and answer within that scope. Follow the project's instructions and existing permissions throughout.

## Work in development

- Edit the local checkout and run the benchmarks and tests yourself. Use local or isolated development fixtures, test accounts and disposable data. A release build is useful for timing when it runs against these same development targets.
- Before running a script, check what it calls, where it connects and whether it publishes anything. A local command can still point at production. If the target is unclear, use a local substitute or a recorded trace and state what it can prove. Keep working on the other checks.
- Keep schema, application and build changes in the repository. Test migrations only on a disposable development database. Leave shared infrastructure, live data and production services untouched.
- Finish with the local diff and a report. A performance pass alone never authorizes a commit, push, merge, remote workflow run, publication or deployment. Treat any such action as a separate task requiring explicit user direction.

## Choose what to measure

When the user names a flow, start there. Otherwise inspect the project, its entry points, benchmarks, existing timings and recent regressions. Pick representative workloads based on likely impact. In an app with little telemetry, sample a cold open, a repeat open, a large list, a write followed by its visible update and a quiet interval. For a library or build, use representative callers or tasks. Choose and run these checks yourself.

Name the start and finish of each operation precisely. A cold launch ends when the first useful screen accepts input. A search ends when the right results appear. A test run ends when the slowest required job finishes.

## Find the expensive work

1. **Capture a baseline.** Record revision, build mode, workload, hardware, data volume, account state and cache state. Reproduce the slow case. Try an empty, typical and heavy input when size might matter. Check a recent trace against today's code before chasing an old hot spot.
2. **Follow one action across boundaries.** Correlate input, frame, request, server span, pool wait, SQL, downstream calls, response bytes and presentation as relevant. Separate elapsed time from cumulative work. Twenty queries running together may consume a second of database time inside a 100 ms request.
3. **Count what multiplies.** Compare one item with a page, one tab with a full session, one message with a burst, cold with warm, visible with covered. Look for work proportional to all rows, subscribers, frames, languages or packages when only a few contribute. For latency, find what the next step actually waits for.
4. **Test the explanation.** Change one condition. Bypass a suspected layer locally, compare a plan, hide the moving layer, or start with a warm pool. State the prediction first. If the count drops and the wait stays, report the resource saving separately and keep tracing the wait.
5. **Rank by impact.** Use frequency × observed cost for capacity, time on the critical path for latency, and the affected population for reach. Prefer removing work at its source. For a cache, identify the key, owner, byte bound, freshness rule and invalidation path. For parallelism, identify the scarce resource and required ordering.

## Pick the relevant checklist

| Signal | Read |
| --- | --- |
| Slow first paint, sluggish clicks, wasted downloads, repeated navigation, extension overhead | [Web and delivery](references/web.md) |
| Many queries, expensive scans, slow jobs, connection stalls, event backlogs | [Data and services](references/data.md) |
| Cold start, scrolling, frame drops, maps, images, render jobs | [Mobile and rendering](references/rendering.md) |
| Slow builds, tests, developer tools, validators, model calls | [Builds, tests and tight loops](references/tooling.md) |

Use the rows as hypotheses. Pick the ones the trace supports. Look for later fixes and reversals in history before carrying an old technique forward.

## Improve one bottleneck at a time

1. Pick the highest-impact supported cause. Decide which metric should move and which behavior must stay the same. Use the project's existing harness or build a small reproducible probe. Run it on the original code before editing.
2. Implement the smallest change that removes the cost at its source. Preserve the user's work and the product's behavior. Keep each experiment separable so you can discard a failed attempt without disturbing other edits.
3. Run the affected tests and repeat the workload. Use the checks below to compare performance and correctness. If the change breaks behavior, shifts the cost elsewhere or gives no benefit beyond noise, refine it or remove your experiment and try the next supported approach.
4. Reprofile after each retained fix. Continue through the remaining high-impact opportunities in scope. Stop when the requested target is met, further gains lack evidence or the next change requires a product decision or unavailable access. Run the original workloads again on the combined result.

If a check fails to run, diagnose it, try another permitted way to measure the same thing and finish independent work. Keep unverified results separate from demonstrated gains. Remove temporary probes and fixtures you created and close only your own test processes.

## Example

A page needs a count and a list. With ten rows, the count endpoint makes twelve reads. With fifty rows, it makes fifty-two. Record the repeated query and walk back to the caller. If the count builds every card, share the list's visibility predicate and count eligible IDs directly. Compare the count against the unpaginated eligible set for a visitor, a blocked user and an owner. Check that joins do not count a row twice. Repeat both sizes and time the page. If the list still controls when the page appears, record the database saving and investigate the list next.

## Prove the result

- Run old and new on the same inputs, alternating the order when practical. Retain a cold case and a repeat case. For noisy results, repeat the baseline against itself. Report sample count, median and spread. Use tail percentiles only with enough samples. Flag changed fixtures, competing load, different devices and simulated conditions.
- Measure through the **next action**. A deferred import may move the delay to the first click. A worker can free the UI while burning the same CPU. A smaller response can still require the full query. Check bytes, CPU, peak memory or queue depth alongside user time where they can trade off.
- Compare output and side effects on the same data. Include order, duplicates, pagination, permissions, account changes, failure and recovery. For motion, compare fixed timestamps and the actual transition with a late response. For tests, compare assertions and isolation.
- Keep a cheap regression check that fails on the old behavior when practical. Examples include a bounded query count as a fixture grows, a route budget from a release build, a cold-start import probe or a hidden screen with zero active timers. Avoid exact stopwatch thresholds on noisy shared runners.

## Report what changed

Lead with the measured outcome for the whole workload. For each retained change, give the cause, files changed, before and after with units, test conditions and any trade-off. List the checks you ran and their results. Mention discarded experiments when they explain a decision. If nothing improved reliably, say so and explain what you ruled out.

Name the development environment and distinguish real runs from simulations and test doubles. Separate measured results from estimates, historical figures and remaining leads. For any blocked verification, name the blocker and the exact missing check. Never claim a gain you could not verify.

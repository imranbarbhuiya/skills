---
name: perf-hunt
description: Investigate slow user flows, high resource use, large bundles, or slow builds and tests. Use when asked to find performance wins, diagnose a regression, or optimize and verify a specific workload.
---

# Performance hunt

Start with one operation a person cares about. Name its start and finish precisely. A cold launch ends when the first useful screen accepts input. A search ends when the right results appear. A test run ends when the slowest required job finishes.

For an audit, rank the findings and show how to reproduce them. When asked to fix the problem, implement the strongest supported change and measure again. Keep the investigation within the requested environment and permissions.

For a broad request like “find the biggest wins”, use existing timings, traffic and recent regressions to choose representative flows. If little telemetry exists, sample a cold open, a repeat open, a large list, a write followed by its visible update and a quiet interval. Look for a surprising count before reading every component. Narrow to the flow that best explains the cost.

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

## Example investigation

A page needs a count and a list. With ten rows, the count endpoint makes twelve reads. With fifty rows, it makes fifty-two. Record the repeated query and walk back to the caller. If the count builds every card, share the list's visibility predicate and count eligible IDs directly. Compare the count against the unpaginated eligible set for a visitor, a blocked user and an owner. Check that joins do not count a row twice. Repeat both sizes and time the page. If the list still controls when the page appears, record the database saving and investigate the list next.

## Prove the result

- Run old and new on the same inputs, alternating the order when practical. Retain a cold case and a repeat case. For noisy results, repeat the baseline against itself. Report sample count, median and spread. Use tail percentiles only with enough samples. Flag changed fixtures, competing load, different devices and simulated conditions.
- Measure through the **next action**. A deferred import may move the delay to the first click. A worker can free the UI while burning the same CPU. A smaller response can still require the full query. Check bytes, CPU, peak memory or queue depth alongside user time where they can trade off.
- Compare output and side effects on the same data. Include order, duplicates, pagination, permissions, account changes, failure and recovery. For motion, compare fixed timestamps and the actual transition with a late response. For tests, compare assertions and isolation.
- Keep a cheap regression check that fails on the old behavior when practical. Examples include a bounded query count as a fixture grows, a route budget from a release build, a cold-start import probe or a hidden screen with zero active timers. Avoid exact stopwatch thresholds on noisy shared runners.

Report the action, cause with evidence, change or recommendation, before and after with units, trade-off and remaining uncertainty. Label historical figures, estimates and untested ideas. If measurement is blocked, give the precise missing check and keep the outcome unquantified.

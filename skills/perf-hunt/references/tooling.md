# Builds, tests and tight loops

## Builds and CI

Edit build scripts and workflow definitions in the checkout. Validate the workflow syntax and run the affected build or test steps locally with isolated caches and temporary outputs. Use existing logs for runner comparisons. Report any scheduling or remote cache effects that local runs cannot establish.

| Signal | What to change | How to prove it |
| --- | --- | --- |
| Tests build the whole product | Trace the task graph to the exact consumer of generated output. Scope that dependency to the consumer. Declare the files actually emitted and every input that affects them. Split volatile checks from deterministic ones. | Run from a clean tree, rerun warm, delete an output and change a transitive input. Verify restoration and invalidation. |
| A small edit rebuilds an image | Copy dependency manifests and lockfiles before sources. Isolate per-service stages. Keep compiler caches outside shipped layers. Prune in the producing stage and copy runtime artifacts into the final image. | Compare cold, unchanged, source-only and dependency builds. Inspect layer sizes, cache hit logs and a clean runtime start. |
| Release work runs on every check | Identify duplicate bundling, large upload contexts, redundant compression variants and artifacts too large for remote cache. Generate stable assets once. | Compare the shipped file manifest. Recheck borderline size budgets using the production encoder if CI uses faster settings. |
| Type checking dominates CPU or RAM | Measure per package. Look for inferred nested schema types and duplicate driver declarations. Bind the existing document and subdocument types at schema boundaries. Compare compiler and type-aware lint engines independently. | Compare diagnostics on real code and deliberately broken examples. Check editor, emit and plugins. Tune concurrency to peak RSS. A failed run is incomplete evidence. |
| The suite waits on one shard | Separate queue time, setup, execution and teardown. Balance by historical duration. Keep tests mutating shared state serial until isolated. | Compare the longest shard, total compute, retries and worker memory on comparable runners. |

## Test setup

- **Reference data dominates setup.** Build a clean test template or a binary snapshot keyed by schema, seed inputs and format. Restore transactionally with a clean fallback on mismatch. Compare rows, sequences and constraints. Time creation, save and restore separately. Keep deployed migration history intact.
- **Every file boots the app.** Pool a test app and isolated database per worker when reset is cheaper. Close sockets, stop workers, reset clocks, queues and environment, and release retained app references at teardown. Track RSS across repeated boots. Shuffle order and run the suspected leaking file twice.
- **Test isolation duplicates imports.** Move pure cases to a lighter harness. Share configurable boundary mocks only where DOM, storage and module state can be restored. Keep irreducibly global cases isolated. Check the same test alone and after its worst neighbor.
- **Browser tests spend time asleep.** Wait on a specific state with a timeout, including animation completion when relevant. Reuse authenticated setup for independent contexts, seed via API when login is outside the assertion, and scope flags to the context. Keep a real end-to-end test for the bypassed boundary.
- **Unexpected outbound calls dominate fixtures.** Route irrelevant third-party traffic to deterministic test doubles, including the expected error status. Disclose the substitution. Compare covered behaviors and negative cases when combining tests. Distinguish faster execution from reduced scope.

## Code that runs thousands of times

- **Process launch dominates.** Count child processes, remote commands and round trips. Replace repeated per-file utilities with one traversal or a bounded batch. Preserve output order, per-item errors, timeouts and cancellation. Measure through the following command to catch shifted waits.
- **A validator allocates for branches rarely taken.** Separate construction, first call, valid, invalid, sync and async paths. Lazily allocate issue and promise lists. Hoist invariant closures. Specialize only proven cases. Exercise getters, issue order, refinements, thrown errors and asynchronous side effects against the original.
- **One benchmark claims a large speedup.** Run each revision in a separate process, alternating A–B–B–A. Consume outputs, vary shapes and include small realistic workloads. Compare throughput, retained heap, allocations and bundle sizes. Show regressions hidden by an average.
- **Agent steps keep paying for unchanged inputs.** Keep stable instructions and tool definitions in a reusable prefix. Put per-job data later, compact in chunks and retire inspected media. Batch previews into contact sheets and reuse a rendered artifact only when its inputs match. Check actual cached tokens, request count, output quality and stale artifacts.
- **Streaming text repaints everything.** Batch updates to the active message. Keep earlier messages stable and refresh a costly preview on meaningful size changes or completion. Check time to first token, final flush, cancellation and selection.

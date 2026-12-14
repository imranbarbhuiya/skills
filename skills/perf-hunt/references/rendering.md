# Mobile and rendering

Use a release build for timings. Record hardware or simulator, refresh rate, CPU throttling and graphics backend. Separate process start, JS start, first mount, meaningful content and first input. For animation, align JS tasks, UI commits, GPU work and network completions on one timeline.

## Launch, navigation and lists

| Signal | Intervention | Check |
| --- | --- | --- |
| Bundle shrinks but launch stalls | Count evaluated module factories before the first route and on background wake. Inspect emitted imports for platform-folded branches, barrel side effects, both module formats of the same library and eager schema or icon registries. Split by real entry point. | Compare cold time, modules executed, bytecode and compressed update size separately on each platform. Keep required background registration eager. |
| Native config creation dominates JS start | Trace property reads. An object spread can invoke every lazy getter. Preserve descriptors and resolve view managers on demand where the runtime supports it. | Check first mount from process start, then first use of a deferred view. Compare against the installed runtime before carrying a patch. |
| Splash waits for storage, updates, fonts or services | Embed essential font faces. Restore a small account-bound snapshot of the first screen. Coalesce writes at idle and flush on background. Move optional work after the first useful frame. | Test a stalled update server, corrupt or expired data, sign-out, first install, deep links and startup tasks required by the platform. |
| Detail fetch begins after navigation | Start the matching read on press-in and let the destination consume it. Keep its key and freshness rules identical. | Alternate uncached opens with and without prefetch. Measure press to visible content, cancellations, accidental presses and duplicate calls. |
| A keystroke or timer redraws the whole screen | Subscribe per row to the selected value. Keep the changing draft, counter or clock in a leaf. Inspect compiler skip diagnostics. Cache expensive formatters with their real locale and options. | Count commits for unchanged siblings. Verify changes still reach the active row, a recycled row and the previous screen. |
| One group mounts hundreds of children | Flatten section headings and items into a windowed sequence. Group in one pass and page search at the source. Spread heavy initial mounts across frames. | Trace the largest group, fast flings, blank areas, accessibility order, position restoration and a search that should reach unloaded rows. |
| Icon trees or bitmaps dominate lists | Use thumbnail variants, sprite sheets or a subset font for suitable monochrome paths. Reuse one rendered shape instead of repeating masks and native views. | Check thin strokes, holes, tint, scaling, screen-reader labels, memory and missing assets after an update. |

## Frame budget

- **Finger motion waits for JS.** Keep gesture progress, interpolation and the scene clock on the UI thread. Send only semantic changes across the bridge, such as a new selected stop. Precompute the route. Verify interruption, reduced motion, backgrounding and cancellation.
- **A response freezes an otherwise smooth animation.** Replay it mid-motion. Profile the burst of new native views. Mount a bounded number per frame and gate the dependent action on readiness. Measure the gap before that action as well as the longest frame. Fixed-time scene comparisons alone can miss this gap.
- **Every particle allocates work.** Draw many particles on a shared canvas, grouping paths by paint where blending permits. Reuse paint, path and bounds objects, reset state between draws, parse colors once and cache a gradient sprite by its inputs. Compare translucent overlaps and edges.
- **One moving object redraws the world.** Separate static backgrounds, changing overlays and hit targets. Preproject geometry at build time when projection is fixed. Update lines only after a visible movement threshold, then force the final precise state.
- **Panning triggers layout or collision detection.** Move the visible marks with transforms during the gesture. Settle placement, collisions and labels at rest, resize or filter changes. Isolate hover and avoid framebuffer reads during movement. Check zoom, hit testing and the final frame.
- **The screen is still but the process is busy.** Pause clocks, location reads, shimmer and drawing during rests, offscreen, under another route or in the background. Resume once from current state. Test Back and rapid hide/show for frozen scenes or duplicate loops.
- **CPU painting remains expensive.** Try a worker for independent drawing or a GPU path for repeated transforms. Compare total CPU, UI stalls and power on a real GPU as well as fallback rendering. Test context loss, touch, keyboard and worker disposal.

## Native and server rendering

| Profile | Intervention | Check |
| --- | --- | --- |
| Thousands of label layout stacks | Use a cheap single-line path and reuse the expensive multiline layout state. Skip identical frame assignments, empty paints and offscreen label updates. Specialize uniform-height lookup while preserving the variable-height path. | Compare mount, update, scroll and teardown, including recycled labels, wrapped text, selection and blank rows. |
| Repeated decode, blur or color conversion | Cache decoded pixels and masks by content plus render parameters. Reuse scratch buffers and compressors. Skip alpha work only when opacity is proven. | Bound by retained bytes, include idle buffers and test cache pressure, transparent edges and color fidelity. |
| Long animations exhaust memory | Hoist static layers. Decode and encode in bounded batches. Send only changed rectangles when compositing permits. Stream completed frames in order and reserve memory for decoder canvases. | Decode the result. Compare every frame, duration, disposal, alpha and loop count. Measure peak memory with concurrent jobs. |
| Encoding dominates end-to-end time | Sweep filter, codec and compression settings over typical and worst inputs. For lossless changes compare decoded pixels. | Report time and file bytes together. Check delivery limits and download time. A faster encoder can produce much larger files. |

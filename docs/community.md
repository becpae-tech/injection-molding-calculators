# Community measurement

From the repository root run `node examples/reach.mjs` for a public GitHub snapshot. Compare two saved snapshots over the same set of release tags. Cumulative requests include retries and test downloads. Contributor counts include maintainers. Compare the issue and pull request totals only within the reported page limits.

The website accepts ordinary links such as [the C06 example](https://sujiaomoju.com/calculators/cycle-time/?utm_source=devto&utm_medium=community&utm_campaign=cycle_review&utm_content=en). Use one of `linkedin`, `reddit` and `devto` as the source. Use the page locale for content. Only an operator with approved access to a site-specific export can run `node examples/referrals.mjs` with combined log lines on standard input. It emits grouped 200/304 GET requests and discards unrecognized campaigns. It cannot identify visitors, sales or search rankings. Without that input, website totals are unknown.

## Recreate the animation

Run `npm run demo`, then `python examples/capture-cycle.py preview` with Chrome, Playwright and ffmpeg installed. The screen recording samples both states of the actual C06 timeline. Its time scale is compressed. For this two-cavity example the screw finishes recovering within cooling in the first run. Sequential recovery adds eight seconds in the second. Compare against observed start-to-start times before using these estimates.

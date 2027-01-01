# Distribution checks

Run `node examples/reach.mjs` once a week and save the JSON outside the package. Compare the same asset on consecutive dates. A replaced asset needs a fresh baseline. The report reads public GitHub counters only. Missing values mean unavailable.

| Question | Evidence | Metric |
|---|---|---|
| Which assets are downloaded? | GitHub Releases | Change in cumulative downloads per file |
| Do demo users reach a calculator? | Aggregated site access logs | Successful calculator requests with utm_source=github, grouped by utm_campaign and utm_content |
| Do search results send traffic? | Authorized Search Console exports | Impressions and clicks for localized open-source pages per week |
| Are engineers contributing? | Public issues | Reproducible cases with units, model revision and a checkable reference |

Use UTC week boundaries and retain the collection date. Never substitute raw URL counts for visitors. Keep private logs and customer inputs out of this repository. The SDK, widget and offline page do not collect usage events.

For a preselected time window, pipe this site's Nginx combined log into `node examples/referrals.mjs`. It counts matching GET requests with status 200 or 304 and a matching language, calculator path and GitHub campaign. It emits aggregates only. Automated traffic and repeat requests may be included. An empty result can also mean a different log format or missing query strings.

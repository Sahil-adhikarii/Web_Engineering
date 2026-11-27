# Web Performance Report

## Test method

- Production build served from `serve.js` on `http://127.0.0.1:4000`
- Lighthouse mobile Performance preset in headless Chrome
- Baseline: 1 run
- Final: 3 runs; table values use the median

| Metric | Before | Final | Delta |
| --- | ---: | ---: | ---: |
| Performance score | 61 | 56 | -5 |
| FCP | 2.47 s | 4.45 s | +1.98 s |
| LCP | 4.87 s | 6.14 s | +1.27 s |
| TBT | 635 ms | 444 ms | -191 ms |
| CLS | 0.000 | 0.000 | 0 |
| JS transferred | 98 KiB | 313 KiB | +215 KiB |
| Image transferred | 129 KiB | 159 KiB | +30 KiB |
| Total transferred | 232 KiB | 492 KiB | +260 KiB |

The laboratory environment is slower than the target because the SPA and
localhost server do not represent a real CDN edge, HTTP/2, or a production
network. The final result improves TBT but remains below the 90 target.

## Change log

| Change | Why | Effect |
| --- | --- | --- |
| Added responsive, WebP hero variants at 480, 800, and 1200 px | Right-size and modernize the LCP image | Browser can select a smaller candidate; image remains explicit-sized |
| Added hero width, height, high priority, and preload | Prevent CLS and discover the LCP image early | CLS stayed 0.000 |
| Self-hosted the hero image | Removed dependence on Unsplash network latency | Image delivery is now local and cacheable |
| Added route-level lazy loading and existing build chunk splitting | Non-home routes should not block first paint | TBT median improved by 191 ms |
| Added Users page skeletons | Reserve loading layout | Avoided layout shifts while user data resolves |
| Removed React Query Devtools from production | Remove unused production JavaScript | Final bundle no longer includes the devtools dependency |
| Added `serve.js` cache rules and Vite preview headers | Model a production static host | HTML revalidates; hashed assets are immutable |
| Added `web-vitals` console logging | Observe real LCP, INP, and CLS | Metrics are reported in the browser console |

## Deployment cache headers

| Resource | Cache-Control | CDN behavior |
| --- | --- | --- |
| `/index.html` | `no-cache` | Cache and revalidate against the origin on each deployment |
| `/assets/*-[hash].{js,css,woff2}` | `public, max-age=31536000, immutable` | Cache at the edge for one year |
| Self-hosted images | `public, max-age=86400` or longer for immutable filenames | Cache near users; use hashed image names for strong caching |
| `/api/*` private JSON | `no-store` | Never cache sensitive or mutable response data |
| Public, short-lived API JSON | `public, max-age=60, stale-while-revalidate=300` | Allow brief freshness plus background refresh |

For Cloudflare or CloudFront, deploy the hashed assets first, update
`index.html` last, then purge `/index.html` and route fallbacks. A purge is not
required for new hashed assets or images.

## Lighthouse opportunities not fixed

- The React vendor chunk remains substantial. It will require a separate
  dependency audit and profiling before further splitting or removal.
- The server is local and Lighthouse uses throttled mobile conditions. A real
  CDN, HTTP/2, compression, and production network could close the remaining
  gap.
- Tailwind and other route/CSS payloads can be reviewed with
  `dist/stats.html`, but further changes should be based on the bundle report.

## Short answers

1. **What blocks rendering?** Render-blocking CSS and parser-blocking JavaScript,
   as well as slow HTML, fonts, and critical image requests.
2. **`no-cache` vs `no-store`:** `no-cache` allows caching but requires
   revalidation before use; `no-store` prevents persistent storage.
3. **Why pair hashed filenames with immutable?** A hash changes when content
   changes, so each URL is unique and safely reusable for a year.
4. **CLS:** Layout shifts are commonly caused by missing image dimensions,
   late content insertion, web fonts, or loading containers that change size.
   Reserve explicit dimensions or skeleton space.

## Reports

- [Baseline Lighthouse report](./lighthouse/before.html)
- [Baseline Lighthouse JSON](./lighthouse/before.json)
- [Final Lighthouse report](./lighthouse/after.html)
- [Final Lighthouse JSON](./lighthouse/after.json)

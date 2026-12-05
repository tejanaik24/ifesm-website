# IFESM Job 5 · Apps and Services

December 5, 2026. Built on the local, uncommitted round 2 homepage. The Clients page and Recent Orders were outside this change. No commit or deployment.

## What changed

- The Apps hub now gives AURA, NITA, MyNIFS and Vachas full-width showcases. Their detail pages and homepage previews share the same scroll-triggered callout component. The Vachas detail page switches to the supplied phone screenshot and its corresponding box coordinates at mobile widths. AURA retains its SAFVR attribution.
- NITA, MyNIFS and Vachas each show their lead screen and two more screens in a perspective gallery. Each screenshot has a Demo data caption. The MyNIFS payroll capture was regenerated from its HTML mock in Edge at 1600 × 1000 and WebP quality 82. It is 83,300 bytes. The badge now starts at x=1504, y=959, with the user name up in the top bar.
- Services shares the homepage's dynamically loaded, on-demand extinguisher scene. The ten category panels reuse the matching homepage photos and add photo depth, scroll reveals and an in-page category index. All 82 service entries, the approach, the reasons to choose IFESM, the quality policy and the quote form are present. The homepage and Services match on all ten fragment IDs. Lenis remains in the site layout.

## Browser and build checks

- The production build exported 20 pages. Lint passed with zero warnings, `git diff --check` passed, and the Impeccable detector returned no findings on the changed UI sources.
- Playwright ran the static export in Edge 158.0.4370.61 at **390 × 844** and **1440 × 900**. The routes tested were the homepage, Services, the Apps hub and all four app detail pages. At each size the run checked 13 scroll positions per route, with **0 px** horizontal overflow, **zero console errors** and all main-page images decoded.
- At each size, 30 callout boxes across the homepage, Apps hub and detail pages appeared after scrolling. The supplied app box positions and sizes were within 0.35 percentage points of the JSON coordinates, with labels inside the screen bounds. The hub's offscreen callouts started hidden and appeared when scrolled into view. The three apps' galleries each loaded two 1600-pixel-wide images.
- All **10 of 10** homepage service links landed on their matching sections at each size, about **17–18 px** below the viewport top. The hero link reached the quote form and the form blocked an empty submission. The first mobile pass found 1 px of overflow from an existing sideways reveal. The vertical replacement passed the retest.
- The canvas on mobile was 523 pixels wide for a 349 CSS-pixel stage, a ratio of **1.499×**. Desktop measured **1×** at DPR 1. The mobile checks with reduced motion and with WebGL blocked each showed the training photo and no canvas. NITA's callouts were visible with reduced motion.

## Services performance at 4× CPU slowdown

Measured with Edge DevTools at a 390 × 844 touch viewport and emulated device DPR 2.75. These numbers count browser animation callbacks. The hero sample combines pointer input and short scroll changes. Each panel sample scrolls 1,700 CSS pixels through the category panels.

| Sample | Duration | Mean browser fps | 95th-percentile frame interval | Gaps over 50 ms |
| --- | ---: | ---: | ---: | ---: |
| Idle baseline | 1.8 s | 143.1 | 7.1 ms | 0 |
| Hero pointer and scroll | 2.6 s | 76.6 | 21.0 ms | 1 |
| Category panels, first scroll | 3.0 s | 127.0 | 13.9 ms | 0 |
| Category panels, repeat scroll | 3.0 s | 142.6 | 7.1 ms | 0 |

## Screenshots

| View | Desktop | Mobile |
| --- | --- | --- |
| Homepage | [Hero](round3-shots/desktop-home.png), [app previews](round3-shots/desktop-home-nita.png) | [Hero](round3-shots/mobile-home.png), [app previews](round3-shots/mobile-home-nita.png) |
| Services | [Hero](round3-shots/desktop-services.png), [category](round3-shots/desktop-services-category.png) | [Hero](round3-shots/mobile-services.png), [category](round3-shots/mobile-services-category.png) |
| Apps hub | [AURA showcase](round3-shots/desktop-apps.png), [Vachas showcase](round3-shots/desktop-apps-vachas.png) | [AURA showcase](round3-shots/mobile-apps.png), [Vachas showcase](round3-shots/mobile-apps-vachas.png) |
| NITA | [Lead](round3-shots/desktop-nita.png), [gallery](round3-shots/desktop-nita-gallery.png) | [Lead](round3-shots/mobile-nita.png), [gallery](round3-shots/mobile-nita-gallery.png) |
| MyNIFS | [Lead](round3-shots/desktop-mynifs.png), [gallery](round3-shots/desktop-mynifs-gallery.png) | [Lead](round3-shots/mobile-mynifs.png), [gallery](round3-shots/mobile-mynifs-gallery.png) |
| Vachas | [Lead](round3-shots/desktop-vachas.png), [gallery](round3-shots/desktop-vachas-gallery.png) | [Lead](round3-shots/mobile-vachas.png), [gallery](round3-shots/mobile-vachas-gallery.png) |
| AURA | [Lead](round3-shots/desktop-aura.png) | [Lead](round3-shots/mobile-aura.png) |

The mobile Services hero also has [reduced-motion](round3-shots/mobile-services-reduced.png) and [WebGL-blocked](round3-shots/mobile-services-no-webgl.png) captures.

## Limits

- AURA uses the supplied illustrative CCTV scene. Its earlier screenshot placeholders were removed. No additional AURA product screenshots were supplied.
- Physical phone performance and live form delivery were outside this local check. The performance sample measures browser callbacks under CPU emulation.

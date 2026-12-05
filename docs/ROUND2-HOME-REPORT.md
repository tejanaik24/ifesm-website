# IFESM homepage owner feedback · Job 4A

December 5, 2026. Built on the existing uncommitted redesign in the local working tree. No commit or deployment.

## What changed

- Restored the original IFESM cream (`#F5F1E8`) with red accents. The hero, apps, testimonials and full-width quote now sit on cream, with charcoal reserved for smaller surfaces and labels.
- Restored Lenis wheel easing with native touch scroll. Horizontal overflow uses `clip` so the service panels can use native sticky positioning.
- Built a low-poly fire extinguisher from Three.js primitives. It turns with pointer movement and page scroll. The scene loads client-side, draws on demand in view and caps pixel ratio at 1.5. The existing engineer photo fills the panel with reduced motion or unavailable WebGL.
- Restored the staggered Matter.js fall and desktop pointer nudge. All 30 moving badges share one 81,536-byte WebP sprite sheet and a single 2D canvas. The drop pauses offscreen, stops updating when settled and shows a static logo grid with reduced motion. The first group of 30 client logos remains visible in the grid.
- Rebuilt the ten-service portfolio as a scroll-driven perspective deck. Each panel retains its title, copy, photograph and link. Only adjacent panels overlap. The ten service photo transfers fell from 2,234,950 to 869,668 bytes (61% smaller) using WebP versions of the existing photos.
- Kept the annotated AURA example and SAFVR attribution as the lead. The homepage shows the supplied NITA, MyNIFS and Vachas previews in raised screen frames. If any of those files is absent during export, its frame uses a neutral placeholder. Training imagery, stats, testimonials and accordions use lighter perspective effects.

The installed versions are Next.js 13.5.4, React 18.2.0, Three.js 0.173.0, React Three Fiber 8.18.0 and Drei 9.122.0. Fiber 8.18.0 declares React and React DOM 18 support. Drei 9.122.0 declares React 18 and Fiber 8 support. See [React Three Fiber on-demand rendering](https://r3f.docs.pmnd.rs/advanced/scaling-performance) and [Next.js 13 static exports](https://nextjs.org/docs/13/app/building-your-application/deploying/static-exports).

## Verification

- `npm run build` passed and exported 20 pages. `npm run lint` passed with zero warnings. `git diff --check` passed. The Impeccable detector reported no findings in the scanned homepage components.
- Served `out/` over local HTTP and tested with Playwright and Edge 158.0.4370.61 at **390 × 844** and **1440 × 900**. The homepage logged **zero console errors, warnings or failed HTTP responses** in both runs. Horizontal overflow measured **0 px** at eight scroll positions per viewport.
- The WebGL hero drew at both sizes and changed pixels with pointer input on desktop. The emulated mobile canvas was 523 px wide against a 349 CSS-pixel width (1.499×). The reduced-motion and blocked-WebGL checks each showed the static engineer photo with no hero canvas. Reduced motion also showed all 30 static gallery logos and a non-sticky service list.
- The moving logo canvas visibly changed during the drop. All **30 of 30** logos were inside the gallery when the simulation settled at both sizes. A touch swipe starting inside the mobile gallery moved the page **76 px**. A desktop wheel over the gallery moved it **141 px** within the 450 ms sampling window.
- Scroll changed the service panel's 3D transform at both sizes. All ten service links could be reached by Tab in order with visible focus, and Enter opened the tenth link. AURA displayed its three annotations. All three supplied app previews loaded.

## Mobile performance sample

Playwright emulated a 390 × 844 touch viewport at DPR 2.75 with Edge DevTools **4× CPU slowdown**. The host used AMD Radeon 780M graphics and a 144 Hz display. The sample counts `requestAnimationFrame` callbacks. The Matter.js simulation advances at 60 steps per second when active. Hero input combined pointer movement and short scroll changes. The service passes each scrolled about 1,350 CSS pixels.

| Sample | Duration | Mean browser fps | 95th-percentile frame interval | Frame gaps over 50 ms |
| --- | ---: | ---: | ---: | ---: |
| Idle baseline | 1.6 s | 143.6 | 7.1 ms | 0 |
| Hero pointer and scroll | 2.4 s | 137.4 | 7.2 ms | 0 |
| Active logo fall | 2.4 s | 143.2 | 7.1 ms | 0 |
| Services, first scroll | 3.0 s | 136.3 | 7.3 ms | 0 |
| Services, repeat scroll | 3.0 s | 141.6 | 7.1 ms | 0 |

## Screenshots

| Section | Desktop | Mobile |
| --- | --- | --- |
| Hero | [1440 × 900](round2-shots/desktop-hero.png) | [390 × 844](round2-shots/mobile-hero.png) |
| Settled logos | [1440 × 900](round2-shots/desktop-logos.png) | [390 × 844](round2-shots/mobile-logos.png) |
| Service deck | [1440 × 900](round2-shots/desktop-services.png) | [390 × 844](round2-shots/mobile-services.png) |
| AURA | [1440 × 900](round2-shots/desktop-apps.png) | [390 × 844](round2-shots/mobile-apps.png) |
| App previews | [1440 × 900](round2-shots/desktop-app-previews.png) | [390 × 844](round2-shots/mobile-app-previews.png) |

## Open items

- The ten preserved `/services#…` links open the services page. The export currently has **0 of 10** matching fragment targets. The ServicesPage owner can restore deep links by setting each service card's `id` to its existing `category.id`. Job 4A did not edit that worker's files.
- Physical mid-range Android performance is unverified. The numbers above are desktop Edge measurements with mobile emulation and CPU throttling. The missing-app-image placeholder was reviewed in code. All three images were present in the tested export.

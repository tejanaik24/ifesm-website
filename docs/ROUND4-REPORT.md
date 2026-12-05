# IFESM Job 6 · Homepage hero and apps

The worker portrait hero was restored from `HEAD` at `cb59ee7`. The hero source and styles match the committed files, and the homepage retains its cream background. The extinguisher component keeps its existing styles locally so Services can still render it.

The apps sit directly after Services. At 900 px and wider, the section pins for four screens and snaps through AURA, NITA, MyNIFS and Vachas. Each screen uses the supplied image and callouts, with a **Book a demo** link to its detail page. Phones and reduced-motion users get all four apps in normal page flow. Reduced motion shows the callouts immediately.

## Verification

- `npm run build` exported 20 pages. `npm run lint` passed with zero warnings. The design detector and `git diff --check` passed.
- Edge 158 tested `out/` through a local server. At 1440 × 900 the pin measured 900 px high, and wheel input snapped to all four states at 900 px intervals in both directions. The section released into the following homepage section. Re-entering worked from either direction, and the side controls jumped to all four states using mouse and keyboard input.
- At 390 × 844 the apps stacked in order, with each panel at least 700 px tall and its callouts drawing in on entry. The 899 px and 900 px checks confirmed the breakpoint. With reduced motion on desktop, all four screenshots and their callouts appeared without a pin.
- The checked viewports had zero horizontal overflow and zero browser console errors. The Services extinguisher still rendered in a smoke check. Phone testing used an Edge touch viewport. The work is local and uncommitted.

## Screenshots from the local static export

| View | Edge at 1440 × 900 | Edge at 390 × 844 |
| --- | --- | --- |
| Hero | [Desktop](round4-shots/desktop-hero.png) | [Phone](round4-shots/mobile-hero.png) · [Worker photo](round4-shots/mobile-hero-photo.png) |
| AURA | [1/4](round4-shots/desktop-aura.png) | [AURA](round4-shots/mobile-aura.png) |
| NITA | [2/4](round4-shots/desktop-nita.png) | [NITA](round4-shots/mobile-nita.png) |
| MyNIFS | [3/4](round4-shots/desktop-mynifs.png) | [MyNIFS](round4-shots/mobile-mynifs.png) |
| Vachas | [4/4](round4-shots/desktop-vachas.png) | [Vachas](round4-shots/mobile-vachas.png) |
| After the pin | [Next homepage section](round4-shots/desktop-after-apps.png) | |

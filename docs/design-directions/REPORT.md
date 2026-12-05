# IFESM design directions report

## Delivered

- [README](README.md) compares the five design families and recommends **Early Warning**.
- [Early Warning](d1.html), [Fireline](d2.html), [Shift Ready](d3.html), [On the Ground](d4.html), and [Plant Desk](d5.html) are direct-open HTML prototypes with inline styles and scripts. Each includes a hero, its signature interaction, four app entries, three enquiry paths, and WhatsApp and Call links.
- The form prepares a URL-encoded WhatsApp draft with the visitor's name, company, selected enquiry and, when relevant, app. Preparing the draft stays in the preview. The separate review link hands off to WhatsApp.
- Each standalone AURA page is specified in the README. The previews show the homepage slice and use the exact label **In partnership with SAFVR** wherever they introduce AURA as a feature.

## Source choices

- The brief, repo BRAIN.md and legacy home/profile pages give **2001**. The current hero component says **2002**. The previews use **2001** as requested.
- Credentials and positioning come from the brief and repo/legacy material. The IFESM WhatsApp and phone links use the number in the current contact and footer source.
- The supplied AURA brochure summary is the source for live detection, automated incident workflow and micro-training. It identifies SAFVR Pte Ltd of Singapore as the partner. The camera and workflow UI are mockups. The repo's archived activity photos were matched to the legacy assets. The packaged warehouse, work-permit and firefighting images differ from the legacy files, so they serve as illustrative scenes.
- Google Fonts are optional at runtime. Images resolve from the existing repo assets. Keep the folder in this repo structure for double-click use.

## Verified and still open

- Opened all five with local `file://` URLs in Microsoft Edge at 320, 390, 768 and 1440 CSS pixels. Tested each signature interaction, enquiry preselection, app names in generated demo drafts, blank/whitespace rejection, and draft link focus. Confirmed local images loaded, no horizontal overflow at the tested widths, and no JavaScript errors. Tested reduced motion and touch emulation at phone widths.
- Reviewed rendered desktop and phone screenshots. The Impeccable scan flagged spacing heuristics on section wrappers and some intentional type and palette choices. The final visual pass adjusted the poster's typography and the Plant Desk mobile photo crop.
- Browser checks used fallback fonts. Google Fonts delivery, a physical Android 60fps trace, and WhatsApp/call delivery remain unverified. The public site could not be reached during this check. Browser checks sent no messages.
- The seven deliverables are under `docs/design-directions/`. The pre-existing source changes were present before this work. No git commits or deployment.

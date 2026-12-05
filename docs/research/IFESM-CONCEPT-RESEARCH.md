# IFESM hero and full-screen app showcase

## Five live references, ranked by fit

All five pages returned HTTP 200 on December 5, 2026. The award notes refer to the specific pages listed here.

1. **Relats — Top Tier Solutions.** A safety manufacturer makes protection visible by giving each product a cinematic scene with technical callouts. On desktop, ScrollTrigger maps scroll progress to video playback time and fixes the scene in place during key sequences. **Borrow** the full-screen handoffs and the pause on a readable frame. The project lead cites Awwwards recognition. The exact award is **not verified**. [Live site](https://toptier.relats.com/) · [Animation source](https://toptier.relats.com/wp-content/themes/relats/js/app.min.js) · [Project lead’s case study](https://www.weareinfinit.com/en/work/relats/)
2. **Terminal Industries.** A truck at sunset turns into a wireframe as you scroll, making an industrial software pitch tangible in seconds. The hero draws a pre-rendered frame sequence to a canvas as scroll advances. **Borrow** the change from familiar plant footage to a view that reveals what the safety team sees. Awwwards Site of the Day. [Live site](https://terminal-industries.com/) · [Awwwards](https://www.awwwards.com/sites/terminal-industries) · [Rejouice case study](https://www.rejouice.com/work/terminal-industries)
3. **Apple Vision Pro.** Large scenes let each use case take over before the next appears. The current page uses CSS sticky viewports and inline video keyed to scroll position, including a design sequence that shows spatial apps in use. **Borrow** the brief move into the screen, followed by a steady frame where the interface can be read. Award **not verified**. [Live site](https://www.apple.com/apple-vision-pro/) · [Live styles](https://www.apple.com/v/apple-vision-pro/l/built/styles/overview.built.css)
4. **ZettaJoule.** A reactor cutaway gives a complex engineering story a clear focal point. The live page pins the reactor section with GSAP ScrollTrigger and scrubs a 140-frame canvas sequence through it. **Borrow** one well-framed change of viewpoint and reveal labels once the image settles. Awwwards Site of the Day. [Live site](https://zetta-joule.com/) · [Awwwards](https://www.awwwards.com/sites/zettajoule) · [Zypsy case study](https://www.zypsy.com/work/zettajoule)
5. **Shopify Editions — Spring ’26.** A large software release stays coherent across distinct product chapters. One React Three Fiber canvas handles scroll-driven scene transitions, lighting and point clouds. The headings, copy and controls sit in ordinary HTML. **Borrow** the shared visual stage, chapter navigation and readable text layer. Award **not verified**. [Live site](https://www.shopify.com/editions/spring2026) · [Shopify designer’s technical walkthrough](https://tympanus.net/codrops/2026/06/26/engineering-the-web-experience-behind-shopifys-spring-26-edition-everywhere/)

## Three hero concepts

Use a cream frame, charcoal labels and IFESM red for the hazard and the next action. Keep “Industrial fire and safety” visible from the first view. Each scene is an illustrative scenario.

### 1. See the risk before it becomes an incident

A normal plant scene becomes an annotated safety view. The reveal shows what a plant head can act on.

1. Open on a working plant aisle with a forklift and a pedestrian approaching a shared crossing.
2. As the camera pushes in, the scene freezes just before their paths meet. The view switches to a cream line drawing and highlights both paths in red.
3. One brief label identifies the conflict. A second overlay shows the separated pedestrian route an IFESM audit could recommend.
4. Return to the photographic view with the new route in place. End on “Plan a site assessment.”

**Media** — One plant image, a matching line-art layer and HTML/CSS overlays. Layered movement gives depth without a live 3D model. **Mobile** — Stack the original and annotated views with short captions and native scroll. **Effort M. Performance risk low** if the first image loads early and the line-art layer stays lightweight.

### 2. Stop it at the spark

One incident shows how early detection and trained response work together.

1. Open on a quiet industrial bay and a brief spark.
2. A small plume appears. The view freezes and a detection marker draws around it.
3. The frame widens to show an alert reaching the onsite team and the response taking over.
4. As the scene clears, bring in “Detection. Trained response. Fire engineering.” and the site-assessment link.

**Media** — Pre-render one 3D bay as a short scroll-scrubbed clip or frame sequence. Use HTML for labels. **Mobile** — Three stills showing detection, response and resolution. **Effort M. Performance risk medium** due to video seeking or image decoding on slower devices.

### 3. One shift, three safety decisions

Follow a single camera path from the gate into the plant to show how IFESM’s services relate.

1. At the gate, a supervisor checks a contractor’s induction status.
2. At the loading bay, the camera pauses where a forklift route crosses a walkway. Tag the spot for review.
3. In the process area, an IFESM engineer flags a blocked access path for correction.
4. Pull up to a site overview. The three locations read as checked, flagged and assigned, then reveal the site-assessment link.

**Media** — A low-poly 3D plant and one scroll-driven camera path on desktop. Labels remain HTML. **Mobile** — Four renders from the same camera route. **Effort L. Performance risk high** because geometry, textures and rendering all compete for the first load.

## Four apps, four full-screen chapters

On desktop, pin a single viewport-height stage with GSAP ScrollTrigger and let scroll move through four chapters. Each app fills the stage on its turn, with a short entrance, a longer still frame for reading and a clean cut to the next app. Keep the device straight during the reading hold. Use CSS perspective for the monitor and phone and reuse the existing WebP screenshots. Load the first image and prepare the next one ahead of its reveal. [ScrollTrigger pin and scrub documentation](https://gsap.com/docs/v3/Plugins/ScrollTrigger/)

| Chapter | What happens on screen |
| --- | --- |
| **1. AURA** | Open on the existing warehouse demo image. Push through the monitor until the CCTV view fills the stage. Draw the existing detection overlays one at a time. Hold on the annotated frame, with “AURA by SAFVR” and “Illustrative demo” visible. |
| **2. NITA** | Slide the camera view away and tilt a monitor into place. Flatten onto the certificate screen (`nita-2.webp`). Draw short leaders to the validity date and public verification link. |
| **3. MyNIFS** | A widescreen monitor moves forward until the attendance table is readable (`mynifs-1.webp`). Focus on monthly attendance and payable days. Use one brief inset of the payroll review (`mynifs-2.webp`). |
| **4. Vachas** | Match-cut from a highlighted dashboard cell to a WhatsApp message. Bring a phone front and centre with the portrait chat asset. Show the AI answer and the staff takeover callout. Release the pin into “Request an app walkthrough.” |

**Progress and controls.** Keep `1 / 4` and the four named chapters on screen. Each chapter name is a keyboard-accessible jump, and the active name follows scroll in both directions. Include “Skip app tour” and keep hidden slides out of the tab order.

**Mobile and reduced motion.** Use four near-full-height chapters in normal scroll, with topic labels and readable crops instead of shrinking whole dashboards. Use `vachas-1-mobile.webp` for the chat and put callout text below the images. With reduced motion, show the same content as stills in reading order.

## Recommendation

Build **See the risk before it becomes an incident** with the **four-chapter pinned app tour**. The hero gives plant heads a recognizable problem and a clear intervention in one scene. Its annotated reveal leads naturally into AURA, and the next three screens show training, workforce administration and enquiry handling. One plant image and the existing demo assets keep the strongest moments feasible on a static site.

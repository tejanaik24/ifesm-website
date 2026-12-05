# IFESM website design directions

Five previews for plant managers and safety heads. Open any HTML file directly in a browser. Each shows the homepage hero, **Our Safety Apps**, and an enquiry form. The AURA product pages are described below for the eventual build.

All five place **Get a quote**, **Free site safety check**, and **Book a demo** in the opening view. Keep quote and site-check actions with relevant services, and demo links beside the apps and on their product pages. Keep WhatsApp and Call easy to reach in the header and footer, with a compact mobile contact bar in the full site if it leaves enough room for form controls. Use the same enquiry form with the visitor's chosen intent already selected.

## 1. Early Warning | Acid Tech Console

[Open D1](d1.html)

**Idea.** An industrial control-room view makes the benefit of spotting a hazard early immediately visible.

**Signature moment.** Tap **Show example alert** to outline a zone in a clearly labelled AURA camera illustration. The image stands still so the detection itself is the point of the interaction.

**Palette and type.** Charcoal green `#141917`, console surface `#202923`, lime `#D1F76A`, off-white `#F0F4EA`, steel-green rules `#596A5F`. Chivo for the hero and body, IBM Plex Mono for camera labels.

**Motion.** One short opacity transition for the detection outline. On reduced motion it switches immediately. Natural scrolling throughout.

**Homepage order.** Hero and example alert, IFESM credentials, flagship AURA and apps, industrial safety services, training, client proof, enquiry and contact.

**Apps and AURA page.** Four console bays with AURA first. The AURA page opens with a larger labelled camera example and **In partnership with SAFVR**, then walks through detecting unsafe acts, conditions and near misses, automating the incident workflow, and reinforcing safe practice with micro-training. Place **Book a demo** beside the example and after the workflow.

**Mobile speed risk.** A real feed or autoplay video would increase data and decoding costs. Use one responsive still and a CSS outline for the initial view. Offer any approved footage after a tap.

## 2. Fireline | Dark Editorial

[Open D2](d2.html)

**Idea.** A full-bleed fire-readiness scene puts IFESM's fire engineering and field work first.

**Signature moment.** Open the fire-readiness check to change the backdrop from an illustrative fire scene to a photograph from IFESM's training archive while the scope of the check opens below the headline.

**Palette and type.** Soot `#1A1310`, dark copper `#2A1C16`, ember `#FF7655`, warm ivory `#FFF0DA`, pale flame `#FFD1AA`. Barlow Condensed for the headline, Instrument Serif Italic for the second line, DM Sans for body and controls.

**Motion.** A brief crossfade driven by the disclosure. Reduced motion swaps the stills immediately. The lead buttons stay in place.

**Homepage order.** Fire scene and site-check entry, IFESM credentials, fire protection and engineering, audits and training, client proof, apps, enquiry and contact.

**Apps and AURA page.** AURA gets a wide featured panel beside a ruled list of NITA, MyNIFS and Vachas. AURA opens with an edge-to-edge camera still, the SAFVR credit beside the product name, and a short detection, incident workflow and micro-training narrative. **Book a demo** sits at the top and at the end.

**Mobile speed risk.** Two large scenes and three font families could delay rendering. Use a tighter mobile crop, subset font weights and defer the second responsive image in production. Check text contrast over both crops.

## 3. Shift Ready | Kinetic Grotesque

[Open D3](d3.html)

**Idea.** A high-visibility site poster gives a shift lead a fast way into training, risk assessment or fire protection.

**Signature moment.** Tap **Train**, **Assess** or **Protect** to replace the poster's picture and service line in place. The large headline anchors all three states.

**Palette and type.** Asphalt `#191919`, workwear amber `#FFAB29`, warm signal accent `#FFBD55`, chalk `#F5F1E8`, warm steel `#7A7469`. Anton for the poster headlines, Barlow for body and controls.

**Motion.** State changes happen on tap or keyboard activation. Keep one fixed image frame across the three states. No automatic rotation or captured scrolling.

**Homepage order.** Shift poster and service selector, IFESM credentials, service details, training and drills, apps, client proof, enquiry and contact.

**Apps and AURA page.** A compact band with an expanded first column for AURA. The product page follows three static, high-contrast panels for spotting a hazard, following up on an incident, and giving teams a short training prompt. Keep the SAFVR credit in the first panel and a demo CTA at both ends.

**Mobile speed risk.** Oversized text can rewrap when the display font loads, and each selection may fetch a photo. Use a stable fallback size, fixed image proportions and an initial image only. Confirm there is room for labels at narrow widths and larger text settings.

## 4. On the Ground | Warm Editorial (Light)

[Open D4](d4.html)

**Idea.** A print-style photo essay makes hands-on training the reason to trust IFESM.

**Signature moment.** Open the field note beneath a real training photograph to read what a site can ask IFESM to cover. The note stays with the image as the page flows.

**Palette and type.** Paper `#F3E8D6`, warmer paper `#E8D7BE`, ink `#26201A`, terracotta `#9A3524`, rule `#8F7864`. Playfair Display in roman and italic for headlines, Instrument Sans for everything else.

**Motion.** Native disclosure for the field note, with an immediate open and close. Additional photos in the full site enter the reading flow as normal content.

**Homepage order.** Training photo essay, IFESM credentials, training programmes, audits and fire engineering, client proof, apps, enquiry and contact.

**Apps and AURA page.** A ruled directory with AURA as the opening feature. Its product page reads like a field brief, with a labelled still, clear SAFVR credit, and short sections on live detection, incident workflow and micro-training. Include **Book a demo** beside the still and after the brief.

**Mobile speed risk.** A long photo essay could fetch too many assets. Load one modest lead image and lazy-load the rest. Keep text in HTML so it stays clear on small screens.

## 5. Plant Desk | Minimal Product

[Open D5](d5.html)

**Idea.** A calm workspace shows how safety teams can move from seeing a risk to responding and training.

**Signature moment.** Select **Detect**, **Respond** or **Train** to see the corresponding AURA step change in a single illustrative workspace.

**Palette and type.** Mineral `#F1F1E5`, sage `#E2E9DB`, plant green `#235E49`, deep green ink `#182D26`, rules `#7E9288`. Space Grotesk for display and DM Sans for body.

**Motion.** The active button and explanation change immediately. No entrance animation or animation loop. The same controls sit in a row on mobile.

**Homepage order.** Workflow workspace and leads, IFESM credentials, apps, industrial services and training, client proof, enquiry and contact.

**Apps and AURA page.** Four simple directory entries with the purpose of each app in one line. AURA becomes a full-width workflow walkthrough with a single annotated still, SAFVR credit next to the product label, distinct text for each step, and a **Book a demo** action in view before and after the walkthrough.

**Mobile speed risk.** Expanding a mock workspace into a production dashboard on the marketing page would add unnecessary script and layout work. Keep it a fixed HTML frame with one gallery image and text that wraps naturally.

## Recommendation

Choose **Early Warning**. A plant safety head can see what AURA does in one tap, then move straight to a demo or a site check. The design gives IFESM's industrial services a clear sales path and gives the four apps a place to grow. One still and one overlay can deliver the signature moment without pinning the page or making visitors wait for a video.

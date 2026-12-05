# IFESM website redesign

Job 3 · 5 December 2026 · Local review

The existing Next.js 13.5.4, styled-components, and cPanel static-export setup remains in place. The original routes, homepage section order, links, content, and photography are retained, with the Apps section inserted after the homepage services. The working tree includes Teja’s pre-existing Clients page and Recent Orders changes.

## Before and after

| Section | Before | After |
| --- | --- | --- |
| Header | Brand lockup, desktop links and mobile drawer | Same destinations plus Apps. Tighter desktop spacing, keyboard access to the Profile submenu, and larger targets in the scrollable mobile drawer. |
| Homepage hero | Light split layout with moving portrait and floating cards | Dark editorial split using the same portrait, credentials, description, and enquiry action. Stronger heading hierarchy and a Fraunces accent. |
| Homepage client proof | Industrial banner, moving logo strip, and physics gallery | Same industrial photo and all client logos in static, legible rows. The mobile view shows the full logo set. |
| Homepage services | Scroll-driven flipbook on desktop and sticky cards on mobile | All ten services in order with the same pictures, descriptions, and destination links. Native scrolling through responsive photo cards. |
| Our Safety Apps | New section | AURA feature with an annotated illustrative still, links for NITA, MyNIFS and Vachas, and a link to the Apps directory. |
| Training banner and summary | Banner, moving ticker, and separate training points | Same banner, six unique ticker messages, training points and summary. Status labels wrap in place and the summary uses Fraunces. |
| Safety leadership and statistics | Two photo cards and impact figures | Existing cards and statistics with the shared display scale, sharper image edges, and clearer spacing. |
| Company introduction | Heading plus Vision, Mission and Quality | Existing layout and content with stronger hierarchy, warmer panels and clearer borders. |
| Offline and online training | Clickable divs in a large accordion | Same items and answers, with tighter spacing and properly labelled keyboard-operable buttons. |
| Training gallery introduction | Gallery introduction and program highlights | Same text, icons, and order with the shared section scale and spacing. |
| Testimonials | Red strip, low-contrast quote text and pointer-only arrows | Deeper red, light readable quotes and bylines, same testimonial photos and navigation via named buttons. |
| FAQ | Wide whitespace and pointer-only questions | Thin rules, shorter spacing and keyboard-operable questions with expanded state. |
| Services | Category lists, Our Approach, Why Choose IFESM, and Quality Policy | Preserved sections and anchors, clearer section headings and card borders, plus a Get a quote form after Quality Policy. |
| Training | Training stats, categories and corporate training CTA | Same sections, photos and email action, with stronger display sizes, section spacing and a high-contrast CTA. |
| Contact | Office photo, address, contact details and email form | Same office information, shared enquiry form, and the original email form under “Send an enquiry by email.” |
| Profile, Gallery, Careers, Job Finder, Blog | Existing profile sections, photo gallery, recruitment flows and editorial pages | Same content and controls with shared page-header treatment, warmer surfaces, sharper edges, and targeted contrast and spacing fixes. |
| Clients and Recent Orders | Client banners, logo groups and Teja’s in-progress content | Shared banner and static logo treatment apply to Clients. Teja’s ClientsPage and RecentOrders files were left untouched. |
| Footer and floating actions | Safety audit CTA, contact links, resource links, panorama and fixed enquiry controls | Same content and panorama, with Apps in Resources, stronger contrast, a more compact mobile link layout, and no idle animation on the advisor launcher. |
| Apps directory and four details | New pages | Existing PageHeader style, app explanations, three problem points, three steps, screenshot placeholders, and a demo form. AURA is credited to the SAFVR partnership. |

## Lead forms and motion

- Each lead form uses name, phone, company, city, message, and a hidden `website` honeypot. The API receives the request type, applicable service or lowercase app ID, normalized Indian mobile number, and source page.
- `NEXT_PUBLIC_LEAD_API` is a build-time URL prefix. The browser posts JSON to `/api/lead` on that origin. With the prefix absent, a request failure, or an eight-second timeout, the form offers the existing IFESM WhatsApp number with a prefilled draft the visitor can review and send.
- Native browser scrolling replaces Lenis and the per-scroll services flipbook. The homepage logo treatments and ticker are static. Existing viewport reveals use lightweight opacity/transform motion, and the AURA scene displays all three annotations immediately with reduced motion.
- The AURA warehouse image is an AI-generated illustration. The boxes point to the uncovered head, forklift and nearby pedestrian, and obstructed exit. The caption reads “Illustrative demo · In partnership with SAFVR.”

## Changed files

| Location | Files |
| --- | --- |
| Export and routes | `public/.htaccess`, `src/app/layout.tsx`, `src/app/(home)/page.tsx`, `src/app/apps/page.tsx`, `src/app/apps/[slug]/page.tsx` |
| New UI and media | `src/components/Common/LeadForm/index.tsx`, `src/components/UI/SafetyApps/index.tsx`, `src/components/UI/SafetyApps/content.ts`, `public/ifesm/aura-illustrative-demo.webp` |
| Shared interface | `src/components/Layout/{index.tsx,GlobalStyles.tsx}`, `src/components/Common/{CareerAdvisorWidget/styles.ts,GetStartedButton/styles.ts,GhostMotif/index.tsx,GhostMotif/styles.ts,MaskText/styles.ts,RevealCover/index.tsx}` |
| Homepage UI under `src/components/UI/` | `HeroSection/{index.tsx,styles.ts}`, `Featured/{index.tsx,styles.ts,GravityLogoDrop.tsx,LogoMarquee.tsx,gravityStyles.ts}`, `OffersSection/{index.tsx,styles.ts}`, `FinancialFreedom/{index.tsx,styles.ts}`, `OfflineOnlineTraining/{index.tsx,styles.ts}`, `JoinSection/{index.tsx,styles.ts}`, `FAQ/{index.tsx,styles.ts}`, `FinancialFuture/styles.ts`, `CompanyIntro/styles.ts`, `IntroSection/styles.ts` |
| Navigation and internal pages under `src/components/UI/` | `Header/{index.tsx,styles.ts,constants.ts}`, `Footer/{index.tsx,styles.ts}`, `PageHeader/{index.tsx,styles.ts}`, `ContactPage/{index.tsx,styles.ts}`, `ServicesPage/{index.tsx,styles.ts}`, and `styles.ts` in TrainingPage, ProfilePage, GalleryPage, CareersPage, JobFinderPage, BlogPage and BlogPostPage. |
| Evidence | This report and the ten images in `docs/redesign-shots/`. |

## Screenshot evidence

| Page | 390px | 1440px |
| --- | --- | --- |
| Home | [390px](redesign-shots/home-390.png) | [1440px](redesign-shots/home-1440.png) |
| Services | [390px](redesign-shots/services-390.png) | [1440px](redesign-shots/services-1440.png) |
| Training | [390px](redesign-shots/training-390.png) | [1440px](redesign-shots/training-1440.png) |
| Contact | [390px](redesign-shots/contact-390.png) | [1440px](redesign-shots/contact-1440.png) |
| AURA | [390px](redesign-shots/apps-aura-390.png) | [1440px](redesign-shots/apps-aura-1440.png) |

## Verification and limits

- `npm run build` generated the static export in `out/`. `npm run lint` passed with two existing warnings in the unused gravity-gallery source.
- Local Chromium checked all 16 site routes at 390px and 1440px. The five requested pages were scrolled, checked for broken images and captured full-length. Visual review led to contrast fixes on the training callout and testimonials, stronger header spacing, and a more compact mobile footer.
- Browser checks covered the mobile Apps menu link, keyboard opening of an FAQ, AURA visibility before and after scrolling, reduced motion, and the preserved contact email form. The lead forms were checked against an intercepted API for success and HTTP 503, including all four product IDs, the directory selector, contact and quote. The unconfigured export was checked for the WhatsApp draft and honeypot. No real leads were submitted.
- The Impeccable source detector returned zero findings for `src/` after fixes. The automatic design hook was unavailable. The design-direction mockups were treated as references.
- Product screenshots are intentional placeholders. Live dashboard delivery, WhatsApp delivery, production cPanel rules, physical Android performance, and cross-browser rendering remain unverified. The live site could not be reached from this environment for a comparison, so the checked-out site was the comparison baseline.
- Repository indexing was declined by automatic approval review over potential source disclosure. Local repository inspection supplied the route and component inventory.
- No commits, push, deployment or hosting changes were made.

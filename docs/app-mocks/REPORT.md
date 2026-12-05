# IFESM Job 4B — App screenshots

The nine standalone HTML files recreate screens from the three local app checkouts. Each screen is marked **Demo data**. Names, companies, employee IDs, certificate numbers, contact details and business figures are synthetic. Phone numbers are masked and example addresses use the reserved `demo.invalid` domain.

## Screens and source files

Source paths below are relative to the named app’s local checkout under `D:/Vyzma/clients/`. Screenshot links open the WebP files. The matching HTML files are in the app subfolders beside this report.

| App and screen | Local UI source | Dimensions | WebP size |
| --- | --- | --- | ---: |
| [NITA 1 · Workers](../../public/ifesm/apps/nita-1.webp) | `nifs-tams/app/src/app/(app)/workers/WorkerListClient.tsx`, `src/components/workers/WorkerCard.tsx` | 1600 × 1000 | 56,976 bytes |
| [NITA 2 · Certificate details](../../public/ifesm/apps/nita-2.webp) | `nifs-tams/app/src/app/(app)/certificates/[id]/page.tsx` and `CertificateDetailClient.tsx` in the same directory | 1600 × 1000 | 43,022 bytes |
| [NITA 3 · Compliance overview](../../public/ifesm/apps/nita-3.webp) | `nifs-tams/app/src/components/dashboard/DashboardClient.tsx`, `StatCards.tsx`, `FilterBar.tsx` and `Charts.tsx` in the same directory | 1600 × 1000 | 67,102 bytes |
| [MyNIFS 1 · Attendance summary](../../public/ifesm/apps/mynifs-1.webp) | `mynifs/app/view-attendance.php` | 1600 × 1000 | 51,840 bytes |
| [MyNIFS 2 · Check payroll](../../public/ifesm/apps/mynifs-2.webp) | `mynifs/app/payroll-runs.php` | 1600 × 1000 | 82,548 bytes |
| [MyNIFS 3 · Employee list](../../public/ifesm/apps/mynifs-3.webp) | `mynifs/app/view-employees.php` | 1600 × 1000 | 85,248 bytes |
| [Vachas 1 · WhatsApp inbox](../../public/ifesm/apps/vachas-1.webp) | `vachas/app/src/app/(dashboard)/inbox/page.tsx`, `src/components/inbox/` (conversation list, message thread and bubble, AI banner and contact sidebar) | 1600 × 1000 | 86,622 bytes |
| [Vachas 2 · Admissions pipeline](../../public/ifesm/apps/vachas-2.webp) | `vachas/app/src/app/(dashboard)/pipelines/page.tsx`, `src/components/pipelines/pipeline-board.tsx` and `deal-card.tsx` | 1600 × 1000 | 58,838 bytes |
| [Vachas 3 · Dashboard](../../public/ifesm/apps/vachas-3.webp) | `vachas/app/src/app/(dashboard)/dashboard/page.tsx`, `src/components/dashboard/` (overview header, KPIs, attention, message volume, reply queue and summary cards) | 1600 × 1000 | 78,684 bytes |
| [Vachas 1 · WhatsApp inbox on phone](../../public/ifesm/apps/vachas-1-mobile.webp) | Responsive view of the same inbox HTML, showing the active conversation | 390 × 844 | 34,912 bytes |

Shared styling references were NITA’s `src/components/ui/Nav.tsx` and `src/app/globals.css`, MyNIFS’s `layouts/header.php`, `assets/css/app.min.css` and `assets/js/config.js`, and Vachas’s `src/app/globals.css`, `src/app/(dashboard)/dashboard-shell.tsx`, `src/components/layout/sidebar.tsx` and `public/inbox-doodle.svg`.

## Capture and callouts

Headless Edge rendered the local HTML through Playwright in offline browser contexts. All captures fit the specified viewport. Every final image was visually reviewed, and WebP quality 82 kept all files below 200 KB.

[callouts.json](../../public/ifesm/apps/callouts.json) contains one entry per image, including the phone capture. Each of the two or three callout rectangles per image was measured from its visible element in the corresponding browser viewport. The keys `x%`, `y%`, `w%` and `h%` use the image’s top-left origin and a 0–100 scale. The site can use this metadata to overlay the labels.

## Fidelity notes

MyNIFS uses the expanded light navigation and falls back to Segoe UI offline because the source loads Nunito Sans remotely. The NITA screen shows certificate details and the verification field visible in the app. The Vachas phone image shows the staff-side conversation in the Vachas inbox for the WhatsApp channel. Some static states and chart values were chosen for the demo and spacing was adjusted to fit the capture. Production appearance was outside the scope of the source-only comparison.

## Job 8A — Story screens

The thirteen story mockups reuse the Job 4B app shells and styles. The Vachas after-hours mockup has both a landscape capture with a phone frame and a separate portrait capture. AURA uses its existing image.

| Image | Story moment | Local source reference | Dimensions | WebP size |
| --- | --- | --- | --- | ---: |
| [nita-story-1.webp](../../public/ifesm/apps/nita-story-1.webp) | Gate registration | nifs-tams/app/src/components/workers/RegisterForm.tsx and PhotoCapture.tsx | 1600 × 1000 | 44,504 bytes |
| [nita-story-2.webp](../../public/ifesm/apps/nita-story-2.webp) | Training in progress and batch attendance | nifs-tams/app/src/components/batch/BatchDetailClient.tsx and AttendanceRow.tsx | 1600 × 1000 | 53,798 bytes |
| [nita-story-3.webp](../../public/ifesm/apps/nita-story-3.webp) | Issued certificate, validity and verification QR | nifs-tams/app/src/app/(app)/certificates/[id]/CertificateDetailClient.tsx | 1600 × 1000 | 45,018 bytes |
| [nita-story-4.webp](../../public/ifesm/apps/nita-story-4.webp) | Refresher due and expired certificates | nifs-tams/app/src/app/(app)/refresher/RefresherClient.tsx | 1600 × 1000 | 49,630 bytes |
| [nita-story-5.webp](../../public/ifesm/apps/nita-story-5.webp) | Audit reports and Excel/PDF export | nifs-tams/app/src/app/(app)/reports/ReportsClient.tsx | 1600 × 1000 | 41,598 bytes |
| [mynifs-story-1.webp](../../public/ifesm/apps/mynifs-story-1.webp) | Attendance import and imported summary | mynifs/app/import-attendance.php and view-attendance.php | 1600 × 1000 | 54,014 bytes |
| [mynifs-story-2.webp](../../public/ifesm/apps/mynifs-story-2.webp) | HR payroll review and send-back action | mynifs/app/payroll-runs.php | 1600 × 1000 | 81,116 bytes |
| [mynifs-story-3.webp](../../public/ifesm/apps/mynifs-story-3.webp) | Generated payroll and individual payslip | mynifs/app/view-payslips.php and print-payslip.php | 1600 × 1000 | 45,582 bytes |
| [mynifs-story-4.webp](../../public/ifesm/apps/mynifs-story-4.webp) | Payroll reports and PF/ESI summary | mynifs/app/report-payroll.php | 1600 × 1000 | 41,438 bytes |
| [vachas-story-1.webp](../../public/ifesm/apps/vachas-story-1.webp) | After-hours enquiry and AI reply in a phone frame | vachas/app/src/components/inbox/message-bubble.tsx and message-thread.tsx | 1600 × 1000 | 30,758 bytes |
| [vachas-story-1-mobile.webp](../../public/ifesm/apps/vachas-story-1-mobile.webp) | After-hours enquiry in a portrait viewport | Portrait capture of vachas-story-1.html | 390 × 844 | 26,420 bytes |
| [vachas-story-2.webp](../../public/ifesm/apps/vachas-story-2.webp) | New admissions lead and tags | vachas/app/src/components/pipelines/deal-card.tsx and contacts/contact-detail-view.tsx | 1600 × 1000 | 61,692 bytes |
| [vachas-story-3.webp](../../public/ifesm/apps/vachas-story-3.webp) | Staff takes over the WhatsApp conversation | vachas/app/src/components/inbox/ai-thread-banner.tsx | 1600 × 1000 | 86,558 bytes |
| [vachas-story-4.webp](../../public/ifesm/apps/vachas-story-4.webp) | Admissions dashboard and demo enquiry counts | vachas/app/src/components/dashboard/kpi-row.tsx and message-volume-card.tsx | 1600 × 1000 | 78,666 bytes |

The matching HTML files are in the app subfolders. MyNIFS story 1 pairs the upload result with the monthly attendance summary from the local app. The NITA certificate QR encodes a reserved demo verification URL. The Vachas takeover screen shows the assigned staff member replying after the AI is paused. All displayed records and figures are synthetic.

Headless Edge rendered each screen offline. Every final WebP was visually inspected. The capture checks verified dimensions, file size, two or three visible callouts per image and bottom-right placement of the Demo data badge. The previous MyNIFS payroll screenshot was recaptured with its badge in the same bottom-right position.

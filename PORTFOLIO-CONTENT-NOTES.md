# Portfolio content notes (read this first in any content session)

Working memory for improving the portfolio copy. Update it at the end of every portfolio work session: add decisions, change a project's status, never delete history.
Last updated: 2026-12-25 (project headers content and the Submit & Publish correction, see "Project headers"). Before that, 2026-12-18 (Voice to Brief Concept added and live, see "Voice to Brief Concept" below; home rows changed for every project). Before that, 2026-11-14 (homepage hover covers on the three featured rows, see "Shared: homepage hover covers"; Installations, App Review Platform and AI Credits Wallet: animated heroes on desktop, still images kept for phones and as fallback; project pages fade in; see "Animated hero" under each project). Before that, 2026-11-09 (Refund Flow rebuilt, local only; Payouts Page rebuilt and pushed 2026-11-09; Collections Manager rebuilt, local only; subtitle and tag change on AI Review Reporting, local only; App Reviews Revamp became AI Review Reporting: fifth redesigned page, Notion applied, PUSHED and live; new rule: section title inside its column; lessons in 'Learned on AI Review Reporting')

> **START HERE for any new page: the section "RECIPE FOR A NEW AGENT" right below, then "PROJECT PAGE SYSTEM" (called DECK-STYLE PAGE SYSTEM before 2026-11-04).** It overrides older parts of this file (the "Standard page structure" table, the goal-first numbered list rule, the Bottom line, Inter as body font, presentation decks). Older sections are kept as history.

## Mobile fixes (2026-12-27, approved for publication)
- Avigail said mobile scroll transitions were too fast. Slowed the shared project-header motion from 160ms to 320ms, including description collapse. Existing collapse/expand thresholds, arrow tracks and reduced-motion override remain. This supersedes the 24 Dec timing.
- AI Review Reporting now uses the updated still Report review modal hero on phones as well as desktop. Removed its desktop-only initialization and fallback-hiding gates; the old Notion image appears only if the hero script fails. No Notion content changes.
- Verified in Chrome at 375, 393, 768 and 1440px: hero scales without horizontal overflow, headers collapse/expand at 320ms on phones, reduced motion is instant, script failure restores the old image. Build succeeded; `npm run check` reports one existing missing image in `dist/projects/installations-demo.html` (`img-c512dd07ee9446f9b42e7a2c83d13601.jpg`). Preview: http://127.0.0.1:18937/projects/app-reviews-revamp.html. Avigail approved the preview and requested publication: "nice push".

## Mobile header motion (2026-12-24, approved for publication)
- Avigail explicitly requested faster and smoother mobile scroll transitions, superseding the earlier instruction to preserve mobile behavior for this follow-up. Unified motion at 160ms, animated arrow grid tracks rather than switching block/flex layouts, measured subtitle height for a real collapse transition, and grouped scroll updates with requestAnimationFrame. Collapse above 48px and expand below 16px to avoid threshold flicker; reduced motion is instant. Desktop unchanged. Avigail approved the local preview and requested publication.

## Project headers: subtitle + description (2026-12-24, live)
- Desktop project headers now show a plain subtitle, then a short description that starts with what she did (planned and designed..., owned..., mapped...), then Role / Worked with / Focus / Year. Inspired by a FinIQ case study she liked. Her rules: short, not markety, no repeated wording between title and subtitle.
- Source: Notion page "Page headers" (44035a9ccf7a81ea91a8eb0c596f8ff5) under the portfolio root. One heading per project title (must match the Notion page title or PROJECT_META title), then the subtitle line, then the description line (separate lines or paragraphs). generate.js reads it (`parsePageHeaders`, `headerFor`); the slug `page-headers` is skipped as a project.
- Phones show the same subtitle and description (her ask, same day): subtitle in the sub-heading style (Jakarta 700 20px), description 16px Roboto; both fold away when the sticky header condenses. The pages' own italic Notion subtitles no longer show when a Page headers entry exists (`.proj-subtitle-head`).
- Desktop width: subtitle and description span two thirds of the content width (`calc(200% / 3)`); full width from 769 to 1100px.
- Facts row labels (2026-12-27, replaces Worked with and Focus): Role / Contribution / Teams / Year, desktop only, still four equal columns. Contribution = what she did on that project (drafted from the page text, she approved the push); Teams = people only, named by function and capitalized ("Product, Design, Legal", never "designers"); solo projects say Independent; AI tools go in Contribution. Values live in PROJECT_META (`contribution`, `teams`):
  - Installations Page: Product planning, UX, code with AI tools | Product, Data, Legal
  - App Review Platform: User interviews, shadowing, testing | Product, Account Management
  - Voice to Brief Concept: Research, UX, prototype with AI tools | Independent
  - AI Credits Wallet: Scoping, UX, content, QA with AI tools | Product, Design, Legal
  - Developer Sale: Systems mapping, UX flows, content | Product, Account Management
  - AI Review Reporting: UX flows, redesign, AI logic | Independent
  - App Collections Manager: Flow mapping, UX flows | Product, other product teams
  - Payouts Page: Competitor research, data visualization | Product, Design System
  - Refund Flow: Journey mapping, UX flows | Product, Billing, Legal
  - App Pricing Page Projects: Competitor research, systems mapping, documentation | Product, Billing, Legal
  - Submit & Publish Widget: Competitor research, wireframing, UX flows | Product, Account Management, Content
  - API Keys Page: Wireframing, UX flows | Product, Engineering, Content
  - App Coupons: Systems mapping, wireframing | Product, Account Management
- Facts row (2026-12-26): Role / Worked with / Focus / Year are four equal columns across the content width (`repeat(4, minmax(0, 1fr))`); still two by two from 769 to 1100px. A fifth "Tools" column was considered and left out: most pages would repeat Figma, and the values wrap.
- Header text gets the same term tooltips as the body (Wix App Market, Wix, Wixel...). The subtitle had `overflow: hidden` for the condensed collapse, which cut tooltips: now `overflow: visible` on the open editorial header.
- Link previews (meta/og description) now use only the desktop subtitle (the old one joined desktop + mobile text).
- Her wording rules from the review: descriptions start with what she did ("I planned and designed...", "I owned...", "I mapped..."); "Wix App Market", never "Wix marketplace"; no counts of offer types or other made-up specifics; nothing that blames declines on the old tab.
- Content as approved (2026-12-25). Notion "Page headers" is the source; this is a copy for reference, subtitle then description:
  - Installations Page: "A page that shows developers data on who uses their apps." / "I planned and designed developers' most requested page with product, data and legal, and shipped part of it in code. Until then, they emailed support for basic usage data."
  - App Review Platform: "An internal tool for assessing, approving and declining submissions." / "I rebuilt the tool from the ground up after shadowing account managers during reviews, and tested it with them before launch. The old one was stale and missing features they needed."
  - Voice to Brief Concept: "A mobile flow that turns a buyer's spoken request into a list of services to send to freelancers." / "I framed the problem and designed the full flow in 4 days, from first sketches to high-fidelity screens. First-time buyers on a freelance marketplace often don't know which services they need, and have no time to work it out on their phone."
  - AI Credits Wallet: "A shared balance component across Wix products." / "I planned and designed the credits wallet with the billing team, the vertical teams and legal, then did UI fixes and QA in code with Cursor. Wix AI features had started using credits, and free and premium users needed to understand a new billing model."
  - Developer Sale: "A way for developers and Wix to run discounts across the App Market." / "I planned and designed the creation flow, the management interface and how a discount shows across the market. Before, developers couldn't run discounts, and Wix couldn't easily run market-wide ones."
  - AI Review Reporting: "A way for developers to flag spam and abusive ratings on their apps, with AI filtering." / "I planned and designed the flagging flow and how account managers approve each report. Until then, developers emailed account managers, who removed each rating by hand. It wasn't shipped."
  - App Collections Manager: "An internal tool for curating groups of listings across the Wix App Market." / "I mapped the flow, then designed a tool where vertical teams create and manage their own collections, manually or by component type. Before, only the App Market team could use the old tool, so every change went through them."
  - Payouts Page: "A dashboard where developers see what they earned and when they get paid." / "I designed an earnings overview and a searchable transaction history, shaped by account manager feedback and other partner dashboards. Before, developers had only a monthly email or a request to their account managers."
  - Refund Flow: "A self-serve way for developers to give customers their money back." / "I planned and designed a refund flow built into the payouts transaction table, and worked with finance and engineering on its rules and limits. Before, every refund needed an account manager to step in by hand."
  - Pricing Page Projects: "Five parts of how developers charge users on the Wix App Market." / "I owned the app price settings page experience over several years: a Wix-managed free trial, usage-based models, a full plan creation page, a new comparison page and a way to downgrade a plan."
  - Submit & Publish Widget: "A sidebar checklist that shows developers what blocks their app from going live." / "I planned and designed a checklist that shows developers what's missing at every step, then extended it so live apps can publish small changes without a full review."
  - API Keys Page: "Where developers create and manage the credentials their integrations use on Wix." / "I designed the whole flow around one limit: a key is shown only once and can never be retrieved again. It covers generation, permissions, account verification and management."
  - Coupons Page: "A self-serve way for developers to offer discount codes for their apps." / "I mapped the rules and statuses, then designed and built it in the Developer Center. Before, developers had to ask Wix support for each code, and every request took about a week."
- Still open from the review: Coupons says "designed and built" (confirm she built it); Developer Sale and Pricing subtitles repeat "App" from the title area ("App Market").

## Submit & Publish Widget: why apps were declined (2026-12-25)
- Her correction: the old tab at the end was NOT why many apps were declined. Requirements were missing as blockers, so incomplete apps got submitted and declined; the fix added more blockers, so those apps are now blocked from submission. Removed the "Before, blockers showed only in a separate tab..." sentence from the Page headers description (live). TL;DR in the Notion page rewritten to match: "Some requirements were not checked before submission, so many apps were submitted and then declined, and the checks that did exist sat in a separate tab at the very end. We added the missing blockers, so incomplete apps can no longer be submitted." The "What was wrong" bullet "Missing blockers" already said this.

## Hero layout standard: one frame for every project hero (2026-12-26, her rule)
- Her words: "I want layouts to be consistent." Every project hero, still or animated, uses the same frame as the Developer Sale hero image (Notion still, 1587 x 709).
- Canvas: 1587 x 709 (aspect ratio 1587 / 709), soft colored background (the color can change per page).
- Screen: the full 1366 wide Figma frame, Wix Studio header and sidebar included, never the content area alone. Placed 111px from the left and right edges and 84px from the top (in canvas pixels), square corners, soft shadow.
- The screen runs off the bottom of the canvas (cut at the bottom, no bottom margin). She prefers this to a frame that fits fully inside.
- A modal in the hero sits centered vertically in the visible part of the screen below the dark header, with the overlay starting under the header, as in Figma.
- Mock content: invented app names and review text that fit the story, never real brands (AI Review Reporting uses "SnapPrint").
- First built to this standard: the AI Review Reporting still (`report-hero/`, live 2026-12-26). Other heroes made before this rule have not been checked against it yet (she said "not now" to checking them).

## AI Review Reporting: still hero (2026-12-26, live)
- Files: `report-hero/` (report-hero.js, report-hero.css, Figma icons and app icons). generate.js injects it before the Notion hero (slug `app-reviews-revamp`, `REPORT_HERO_VERSION` hash) and copies the folder into dist. The Notion still stays as the fallback on phones or if the script fails. It is built in code (not an image) so text stays sharp; no animation.
- Shows the Report review modal open on the full Wix Studio screen (header, sidebar with App reviews selected, App Reviews table behind the overlay), reason chosen: "Spam or advertising" (lowercase a, as in the Figma loader frame). Lilac background.
- Her picks, in order: report flow (over AI scan or modal reuse); an animated draft was built, then she asked for a still; modal centered vertically; header, sidebar and square browser frame shown; browser cut at the bottom; reason chosen; made-up app ("SnapPrint", was Instagram Pro) and a fitting spam review ("Best deal ever!!!" by deals4unow, 5 stars, fake link superdealz4u-shop.com); layout matched to the Developer Sale image (see Hero layout standard).
- Sources: Figma file nGODMGLCz7FsHcfNA8RidF, modal 1449:54584, loader 1451:39400, header 1449:54587, sidebar 1449:54585. The animated draft (menu, modal, toast, Reported badge, approved row) was kept only in the session scratchpad and is not in the project.
- Text inside the hero renders at about half its Figma size at a 1440 screen (whole 1366 frame shown).

## Static project heroes (2026-12-24, local only, waiting for her review)
- The nine pages without an animated hero (all except AI Credits Wallet, Installations, App Review Platform, Voice to Brief) now show the Notion hero in one wide frame from 768px up: 2000 / 837, the same shape as the credits hero, on the lavender gradient. The screenshot fills the frame from the top, fades out over its last 22% instead of a hard crop, and pans slowly down to its bottom over the first 70vh of scroll (CSS scroll timeline; static where unsupported or with reduced motion).
- API Keys keeps its own shape (already wider than the frame). Phones keep the full image. CSS only, in `style.css` after the "Server: mapping out" rule; no Notion or image changes. Coupons and Submit widget still have a flat gray backdrop baked into their images.

## Developer Sale: animated hero (2026-12-25, live)
- Files: `sale-hero/` (sale-hero.js, sale-hero.css, Figma icons). generate.js injects it before the Notion hero (slug `developer-sale`, `SALE_HERO_VERSION` hash) and copies the folder into dist. The Notion still stays as the fallback on phones, with reduced motion, or if the script fails.
- Story, about 14s per loop: Sales page, Create a Sale pressed, the Create a Sale page opens and fills in (Weekend sale, 20%, plans, billing cycle, First month, Oct 1 to Oct 3, 2024), Save, back to the Sales page with the green "saved" notification and the new row as Active, then the app's pricing page (package picker, "Upgrade Your App Today") slides in: Premium gets "-20%", €10 becomes €8, €10.00 crossed out.
- Her picks: she asked for the real flow (Create a Sale opens the create page), dropped the App Market card ("most of the work was the dashboard and pricing page"), and chose the combined version. The Join Wix Sale banner is off the Sales page (the Figma "Sale created success" frame has none), and the page clips its content so nothing draws above it.
- Sources: Figma file sEx43nLUQRwkn0mMlskQRE, Sales page 58:50391, Create a Sale 39:44767, Sale created success 2225:140067. Figma's Packagepicker page is empty, so the pricing card and prices come from the page screen. Subtitle typo in Figma ("be able edit") written as "be able to edit".
- The pricing card covers the table's right side (Status column) for the last seconds; the Active badge shows before it arrives.

## Submit & Publish Widget: animated hero (2026-12-25, live)
- Her ask: show the widget's states changing. `submit-hero/` (css, js, chevron SVG from Figma) rebuilds the widget from Figma "Submissions Summary panel" (StnhwYrTi1uTAE461CKNG4), page "Widget states - archived" (symbols 174:107873 Closed, 241:76809 Open with blockers, 1712:19812 Open with no blockers, 1727:25831 No version to submit; hover 1712:22445). NO CURSOR (her word, same day: "without cursor, just the changes of the widget"; the first version had the Figma hand pointer and a hover state, both removed). Loop: closed, opens (5 blockers red, 2 recommendations, Submit disabled, "Fix blockers" note), blockers count down to a green 0, note folds away, Submit turns blue, holds, fade, repeat (about 6 seconds; she asked for it faster, and to drop the last "no new version to submit" step).
- CHECKLIST PANEL added on her word ("Add the panel", same day): the 420px Side Panel sits right of the widget and runs off the bottom of the frame (Figma page "Side panel - Draft", node 348:48443; empty state from "Panel Empty states", node 373:44934). It slides in when the widget opens; each of the five blocker cards (Missing logo, Set up OAuth, Overlapping permissions, Invalid dashboard page URL, Missing search keywords) folds away as the widget badge and the "Blockers (n)" tab count drop; at 0 the panel shows "You don't have any blockers!" and Submit turns blue. Loop is about 6 seconds. Figma has one placeholder description on every card ("A video is a great way to convince your users to download your app."); on her word ("write some content for it") each card got its own two-line description, written for the portfolio, not product copy (in `BLOCKERS` and `RECS` in submit-hero.js; the video recommendation keeps the Figma line). RECOMMENDATIONS TAB added on her word: after Submit turns blue the panel switches to Recommendations (2) with its two cards (Figma node 348:48944), then the loop restarts, about 7.5 seconds in all. THREE BLOCKERS on her word ("let's do 3 blockers"): Missing logo, Set up OAuth, Overlapping permissions; the count is `BLOCKERS.length`, so adding or removing a line changes the widget badge, the tab and the cards together. Notes above that say five describe the first version and the Figma file. The phone still image still shows 5 blockers. PANEL NAME AND BUTTON corrected by her: the panel is "Submission Summary" / "Here's what you need to submit your app." (as on the page's own screens and the older Figma "Summary modal", node 174:108493), not the later Figma title "Submission and publication checklist"; the no-blockers state has a blue Submit App button under the text (on the page screen "Open panel, no blockers", not in either Figma empty state). When Figma and the page's screens differ, the page's screens win. BACKGROUND: cream gradient #faf6ee to #f0e8d9 on this hero only, a trial she asked for ("not so grey"); the other heroes keep the lavender gradient until she decides. The Figma success illustration SVG is drawn to be squeezed into 120 x 120 (its viewBox is 540 wide), so size it 120 x 120.
- Wired in generate.js like the Installations hero (`SUBMIT_HERO_VERSION`, slug `submit-publish-widget`, copy step to `dist/submit-hero/`). Desktop only with motion allowed; phones, reduced motion or a script error show the Notion still. The cached `dist/projects/submit-publish-widget.html` was patched by hand with the same markup (generator not re-run).
- Pitfall: the site forces `.proj-content p` to 16px with `!important`, so mockup text inside a hero must not be a `<p>` (use `div`). A top margin on the first child collapses out of a measured box: use padding.

## Desktop footer alignment (2026-12-24)
- Footer now shares `--inner-page-inset` with project content and More work, plus the same 12-column grid and 32px gutters. Intro spans six columns; Experience and Contact each span three, with the old extra Contact inset removed. Desktop only; original mobile footer unchanged. Design-system changelog updated.

## Desktop menu scroll fix (2026-12-24)
- Restoring mobile tags introduced an earlier hidden element matching the combined anchor selector. Its zero viewport top plus scrollY moved the desktop menu downward during scrolling. Query the desktop title row first, then fall back to legacy tags/About heading, so the menu keeps a stable viewport position. Mobile remains unchanged.

## Design system synchronized (2026-12-24)
- Updated project typography to nine styles, including desktop display titles, bold summaries and metadata values. Added a shared-CSS header specimen and replaced the old previous/next button example with the left section menu and arrow-prefix project links. Documented breakpoints, spacing, wrapping, hover and unchanged mobile behavior; added the release to the design-system changelog.

## Project header layout (2026-12-24, approved for publication)
- Requested screenshot: oversized project name, generous vertical spacing, bold summary and a facts row beneath. Applied to shared project headers in `generate.js` and `style.css`, with the same markup applied to the cached `dist/projects/` pages for local preview. Existing project copy, fonts and white palette retained; no Notion edits.
- Avigail liked the layout and requested removing the Back to work button; removed from the generator and local previews. Existing tags are shown as Role, Focus and Year beneath the subtitle; no duration or other project facts invented. Desktop title scales from 64px to 120px; phone title from 40px to 64px. Phone condensed header hides the facts and keeps its 20px title and previous/next controls.
- Header wrapping follow-up: removed legacy Installations/App Review subtitle wrapping overrides from the new header, so balanced wrapping applies consistently. Joined the final two subtitle words with a nonbreaking space in the generator and cached previews, preserving the copy and preventing one-word last lines.
- Header alignment follow-up: project contents rail now anchors to the new title row instead of the removed tags row. Removed the project menu title's negative top offset, which clipped it inside the scrolling rail. Brought hero images up by reducing header bottom padding from 64px to 40px on desktop and 28px to 16px on phones. Shared source and cached previews updated locally.
- Further local trial: visible letter tops now align using canvas font metrics for the large project title and menu title, recalculated when fonts load and on resize. Next/Previous project links moved out of the left section menu into the right margin gutter on desktop, sharing the rail visibility and footer fade. Phone controls remain as before.
- Fixed a global `nav a:hover` background leaking into the new right-gutter navigation: explicitly preserve transparent backgrounds and blue text on these links in both normal and hover states.
- Right-gutter links use content-sized hit areas. Avigail clarified that they should left-align within the right gutter, so both labels share a left edge.
- Right-gutter links retain their existing text-link styling; both now use label then arrow: Next project → and Previous project ←.
- Collections Manager follow-up: its text/screens layouts (Problem, Approach, Solution) now use equal halves on desktop, six grid columns for text and six for screenshots. Paired screenshots stay together within the right half and retain their paragraph-level alignment; existing stacking below 1100px remains. Local CSS presentation change only.
- Final navigation preference: Avigail preferred Next/Previous beneath the section links in the left menu. Restored that placement and removed the right-gutter trial CSS/JS. Preserved text-then-arrow labels and existing plain blue link styling, plus the title alignment and equal-half Collections Manager layouts.
- Navigation label follow-up: arrows now prefix both project links (→ Next project, ← Previous project), matching the leading markers of the section menu.
- Publication scope confirmed: desktop only. Restored the original mobile tags, title/subtitle typography, spacing and previous/next controls; new facts and nonbreaking subtitle treatment are desktop-only.
- Release validation: full Notion build succeeded with 177 cached images and no download errors; site validation passed all 23 HTML files. Compared the mobile header against the original generator output, preserving its tags, subtitle and navigation.
- Approved for publication on 2026-12-24, desktop only. Overrides the previously approved page-title scale in the desktop header. Body typography and project content remain unchanged. Preview: http://localhost:8801/projects/ai-credits-wallet.html.
- Browser access host unavailable, so desktop/phone visual review remains pending. JavaScript syntax checks and local HTTP response pass. Restored missing ignored preview images from the main local checkout and copied the existing demo assets. Updated the stale featured-link assertion to expect the four existing featured projects.

## Voice to Brief Concept (live 2026-12-18, commit 41df6ef)
- What: a solo mobile concept for "a freelance marketplace" (from a home assignment). Never name the real company or its AI product on the site or in this public repo; the product is always "the marketplace's AI brief builder". Slug `voice-to-brief`, Notion page 43935a9ccf7a818ea6a2e131b96a8770 under the CMS root. Tags: 2026 · Mobile Concept · AI · Sole designer. Title kept as written ("Voice to Brief Concept", small "to", `keepTitle` in PROJECT_META).
- Home: 4th featured row, category Mobile (new filter button and colours coral #e5484d to amber #f59e0b). The home row uses a shorter line (`homeSub` in PROJECT_META): "A mobile concept where buyers say what they need and AI turns it into a brief." The page keeps the full Notion subtitle. Cover: the recording phone on #f3f3f3 (`covers/voice-to-brief.jpg`); on hover the recording plays in the frame (`covers/voice-to-brief-rec.mp4`). She tried two phones and recording-then-cards, and chose the recording alone.
- Own layout: `buildVoiceToBrief()` in generate.js reads the Notion page as written and shapes it; page CSS, JS and hero video in `vtb/` (all CSS scoped to `[data-project="voice-to-brief"]`). Notion shapes it needs: Research and Principles as `**Title** text` lists (principles end in ` | Tag`); The role of AI as a 4-column block (illustration + `**Title** text`); Flow and UI as one 2-column block per screen, left column `#### Screen title` (Notion heading 4, only this page uses it), a short paragraph and a list, right column the screen(s). Flow becomes a slideshow (pills, arrows, swipe; stacks below 1280px), UI becomes framed rows with a grey panel. The problem and Impact: text plus their illustration side by side from 1400px, stacked below.
- Text edits go in Notion, then rebuild and push. Open: the page's date mention is a placeholder (2026-12-17), ask her the real date. The flowchart still shows the seller; no prototype link.

## Home rows for every project (2026-12-18, her OK)
- No "View →" on desktop rows (phones keep their View button); rows get 24px side padding on desktop.
- All featured hover covers stay inside the 340x158 cover frame (6px radius), no longer the row's full height. hp-covers.js no longer places the layer (`place()` removed) and starts/stops video covers marked `data-hover-play`.
- The moving-lines hero experiment (hero-paths, never pushed) was removed at her request on 2026-12-17; backup in `/Users/avigailb/Documents/Code/portfolio-backups/hero-paths-2026-11-29/`.

## Project section menu (2026-12-14)
- Requested reference: https://varunkhandelwal.in/emr, menu behavior only. Reviewed locally and authorized for publication on 2026-12-14.
- Desktop project pages: numbered section links centered in the left gutter from the top, on screens at least 1200px wide. Current section follows scrolling; links scroll to sections and update the URL hash. Reduced motion jumps directly. The menu uses only a 120ms opacity fade, starting when the footer is 120px below the menu bottom.
- Removed desktop previous/next project links. Mobile retains the original shrinking header and previous/next controls; detection now updates when resizing or loading already scrolled. More work stays below each case study. Project title no longer fades away to reveal the menu.
- Shared project CSS, JavaScript and generator changed; About keeps its existing menu. No Notion content edits. Deploy rebuilds every page from current Notion content.
- Behavior checks pass for visibility, highlighting, navigation, footer fading, responsive state and reduced motion. Full site validation has two pre-existing issues: an outdated homepage featured-link assertion, and installations-demo.html referencing an absent image. Browser host unavailable; Avigail reviewed screenshots in the local preview. Trial history is preserved in the dated notes below.

## Approved typography and principle cards (2026-12-16)
- Shared project typography: Jakarta 48/700 page title, 32/700 section title (including titles inside columns), 20/700 subheading, 16/600 card title; Roboto 16/400 body, 16/700 body emphasis, 14/400 small text. Phone page title reuses 32; condensed title reuses 20. Section labels use 14px normal case, no tracking. Navigation, footer and text inside product demos are outside this case-study scale.
- Principles reuse the TL;DR component: gray #f5f5f5, 20px padding, 8px corners, 24px gap. Keep 01/02/03 numbering in 14px small text, titles in 16px Jakarta semibold, descriptions in 16px Roboto, tags in plain 14px text. Four columns above 1100px, two at 769-1100px, one on phones. Reset inherited grid spans on cards. Supersedes the older numbered-card visual specification.
- The generator renders principles through one shared `principleCard` helper, also used by the design-system demo. No Notion content changes are required for these presentation changes.
- About shares project section-navigation styling and JavaScript: numbered rail, active section and aria-current, scroll-to/hash behavior, responsive visibility and footer fade. Preserve current About body styles.
- About audit (main content, excluding icon arrows, navigation and footer): five font/size/weight combinations. Jakarta 48/700 and 16/600; Roboto 16/400, 14/400 and 14/500. Links are the extra medium-weight variation; a future reduction can merge them into 14/400. Icon arrows are currently 13px.

## Hiring-manager deck (2026-11-18)
A neutral presentation deck of the three featured projects, built from the Intuit deck and the site: Claude Slides artifact "Portfolio Presentation" https://claude.ai/artifact/9BhEHPFqcD3uwpNs4WCJbn (private). Each project follows the site's page order, plus Key decision slides. Her rules for decks: no speaker notes, real numbers are fine (the site's no-numbers rule does not apply), 6 text styles only (display 120, slide title 80, sub-title 40, body 32, small 24, label 24 caps). Hidden TL;DR slides and the upgrade flow sit in an Archive section at the end. AI Credits cover role says "Product designer": she confirmed 2026-12-05 she was the sole designer, change it to match. Project durations not added.

## RECIPE FOR A NEW AGENT: build or rework a project page from this file (written 2026-11-04)
Goal: another agent, with only this file and her CLAUDE.md, can design a project page the way she wants. Follow the steps in order. Where an older section below disagrees with the DECK-STYLE PAGE SYSTEM section, the DECK-STYLE section wins.

### 0. Read order and inputs
0. Helper scripts live in `tools/` (see `tools/README.md`): no-cache preview server, PDF page render and search, screenshot cover-up. Use them instead of rewriting them; `sips` handles image crops.
1. `CLAUDE.md` (short hard rules), then this recipe, then "PROJECT PAGE SYSTEM" below, then fetch ONE of the four redesigned pages from Notion as the exact markup example (see "Reference pages" in that section). Pick the one whose layout is closest to what you are building.
2. You need: the project name and slug (table "Project slugs and categories"), its Notion page ID (table "Notion page IDs"), and her sources for the project (the Notion page itself, her CV, Drive files such as PDFs and decks, Figma links, screenshots she sends). The Intuit portfolio deck is NOT the reference any more. Missing a source, or a project she has not named? Ask her ONE question and wait. The 11 unconverted pages are LATER by her word: do not start one unasked.

### 1. Steps
1. **Backup.** Duplicate the Notion page, move the copy to the workspace root (never leave it under the CMS: it would be published), title it `BACKUP <name> <date>`.
2. **Fetch** the page. Note every image ref (`notion-file-block://...`). Never retype an id by hand; copy it.
3. **Plan the page from the reference pages and her sources.** Use the site section labels (The problem, Approach, Solution, Delivery, Impact & next steps). Each section gets a short plain title written from what her sources say (`## Label | Title`); mark the titles as unconfirmed in your report, she changes them. Use her wording, fixing grammar only. If two sources disagree, ask her (short answers come back).
4. **Write the content in Notion** in the shapes of the table "Notion shape -> what the generator builds". Text and captions: `update_content`. Moving, adding or removing images: `replace_content` with the FULL page, every image ref exactly as fetched, `file-upload://<id>` for new uploads. Never a partial page.
5. **Screens.** Take them from her sources (newest first): screenshots she sends, Figma, PDFs in Drive. Chat images are only sometimes saved to disk: if a file is missing, ask her to send it again. Convert webp with `sips -s format png`, crop with `sips --cropOffset <y> <x> -c <h> <w>`, upload to Notion (steps in "Working method and pitfalls"). Every image except the hero gets a caption `Label - what it shows`. Crop customer names, emails and shop URLs; paint over third-party names with the background colour only when she has not said no blur.
6. **Opt the page in, then generate.** Plain bullets and each layout are opt-in per slug in `projectPage` (generate.js, the block right after `buildAreaCards`): add the slug to the lists passed to `buildDeliveryColumns` (Approach bullets, Delivery bullets) and `buildProblemColumns` (keep bullets); without that the older default builds divider rows. A page that needs another shape gets its own branch (copy the `developer-sale` one) and CSS scoped with `.proj-content[data-project="<slug>"]`; say that you touched shared files. Making plain bullets the default for every page would also change the 11 unconverted pages: ask her first. Then run `node generate.js <slug>` and read the output for errors. A failed image download means a remote (amazonaws) URL in the HTML: rerun until every `<img src>` is `../images/...`.
7. **Preview** on a fresh port with the no-cache server (see pitfalls). Check at 1440px and 375px.
8. **Report** in a few lines: what changed, what differs from the reference pages, what is open, ONE next question. Then wait. Do not commit or push without her explicit go, and say what the deploy will make live (it rebuilds every page from Notion, including anyone else's work in progress).
9. **Update this file** before you stop: project status, decisions log, anything you learned.

### 2. Notion skeleton (shapes only; copy exact markup from the reference page)
```
*Italic subtitle: one line, the outcome*
<date mention>
![](hero image)                         (no caption, not clickable)
TL;DR: Sentence on what was wrong. Sentence on how it was worked. Sentence on the outcome.
## The problem | <short title>
<columns> left: statement paragraphs (+ old-tool images) | right: ### <Rows heading> then bullets </columns>
## Approach | <short title>
<columns> one of three shapes: bullets 2/3 + 1/3, statement + images, or statement 1/3 + bullets 2/3 </columns>
   OR (no columns) one paragraph, then a row of 2 to 4 captioned screens   (Developer Sale)
### Design principles          (optional: the agent may DRAFT principles from the page's own facts, but must show them to her and get her OK before they go into Notion; never add them silently)
<one bridge line>
- **Title** one sentence | Tag
## Solution | <short title>
<columns> one screen | bullets (optional ### The principle in action) </columns>   (or two screens with text under each)
   OR (AI Review Reporting): screen 2/3 first column + `## Label | Title`, paragraph and `### Design decisions` bullets in the 1/3 column; the screen top lines up with the section label
   OR, equal halves (Developer Sale): <columns 50/50> left: one captioned screen | right: the `## Solution | <short title>` heading written INSIDE this column, a paragraph, `### Design decisions` and bullets </columns>
### <title-only sub-section>      (add the title to `subsectionTitles` in generate.js, or write `### Label | Title`)
<columns of captioned images, 2 to 4 across>
## Delivery | Working with the team
<columns> ### Process + bullets | ### Challenges + bullets </columns>
## Impact & next steps | <short title>
<lead paragraph>
- **Label** sentence            (italic bullets are quotes; Impact is the ONE place with divider rows)
### Next steps
<one or two sentences, only facts she gives>
<optional screen right after the Next steps text: it sits inside the rows column>   (Developer Sale `.pr-shot`)
```
No Bottom line. The Last updated line, the side menu (it lists only the labels before the " | ") and More work are generated.

### 3. Definition of done (check all before you report)
- Order and labels exactly as above; nothing between them; no Bottom line.
- TL;DR is exactly three sentences, in the order problem, process, result (the generator adds the three small labels only then).
- Every image except the hero has a caption in the `Label - what it shows` pattern, no em or en dashes, no invented features.
- Numbers: Rounded percentages and multiples are fine ("about 60%", "about 8x", "more than doubled"). Never dollar amounts or exact counts (subscriptions, apps, developers). No hype words. First person where it is her work.
- Screens sit in equal 3:2 boxes; no per-image CSS fights; nothing deleted unless she asked (say so if a screen is dropped).
- Fonts: Plus Jakarta Sans for titles and card numbers and titles, Roboto for everything else. Min 14px. `#555` for secondary text.
- Privacy pass done on every screenshot.
- Preview checked at 1440px and 375px: no overlap, NO ORPHANS (no one-word last lines anywhere), side menu shows the labels, hero not clickable, lightbox opens the others.
- `generate.js` ran clean, all images are local files.
- "Wix App Market" written in full on first mention (tooltip); product names as she writes them.
- Status and decisions written into this file.

### 4. Hard-learned don'ts
- Do not send a partial page to `replace_content`; do not move images by re-referencing them in `update_content`.
- Do not serve the preview with plain `http.server` (her Chrome shows old pages): use `scratchpad/nocache_server.py`.
- Do not invent facts, features or numbers. Her wording goes in as written; flag concerns after.
- Do not add toggles; she cuts screens herself. Do not style plain statements as quotes.
- Do not change shared CSS or `generate.js` without saying it affects every project page. Do not stage files you did not change; another agent may be editing the same repo and Notion (diff before staging; the working tree may hold its work in progress).
- After two "no" answers to proposals, stop proposing and ask for her exact line. A pasted screenshot after a question is not an answer: restate what you think it means in one line first.
- Keep every message short: what changed, what is open, one question. "mm ok" means yes; "mm no" or "no no" means drop it.

### 4b. Learned on Developer Sale (2026-11-04)
- **Local first.** She wants to see a change in the local preview before Notion is edited. Prototype by editing the generated `dist/projects/<slug>.html` (the next `node generate.js` overwrites it, so keep a copy), show it, then write the same content to Notion, teach the generator the layout, rebuild and compare the rebuilt page with the prototype (list the headings and layout classes of both).
- **Sync before you start.** Run `git fetch` and `git status -sb`. This folder was once 44 commits behind GitHub. Stash, `git pull --ff-only`, re-apply with `git apply --3way`, then `npm install` (new packages appear).
- **Going live.** She says "make it live" after the warning. Notion first (the deploy rebuilds from Notion), rebuild locally and compare, commit only the files you changed, push. Nothing to commit because only Notion changed? `gh workflow run deploy.yml` (the workflow has `workflow_dispatch`). Every deploy rebuilds every page.
- **No deck for the project.** Ask for her source files, write plain section titles, say they are unconfirmed.
- **Tools on her Mac.** No PIL and no poppler (`pdftoppm`). Render and search PDF pages with a small Swift PDFKit script, crop with `sips`, paint over text with a Swift CoreGraphics script (sample the background colour next to it). A 347-page PDF is searched by text first, then only the hit pages are rendered.
- **Orphans.** Check in the browser pane with a script that walks every paragraph, list item and caption and counts the words on the last line, at 1440px and 375px; `text-wrap: balance` is on titles, captions and the TL;DR.
- **Shared code.** A fix in `script.js` or `style.css` goes live on every project page (the contents rail lifting above the footer did). Say so before pushing.
- **Short messages.** A bare "figmas" or "dev sale" or a screenshot with no text: say in one line what you think it means and ask one question.

### 5. Where things stand on 2026-11-04
- Converted to the page system (see "Where each page stands" in the next section): App Review Platform, Installations, AI Credits Wallet. Their changes are LOCAL until she says push.
- Not converted: the other 11 project pages, by her word later. The 12-column grid and equal screen boxes already apply to them.
- Homepage, About and design-system page structure: see "Site reference by page type" further down.

## PROJECT PAGE SYSTEM (2026-10-22, called DECK-STYLE PAGE SYSTEM until 2026-11-04): how to build the next page
The four redesigned pages (App Review Platform, Installations, AI Credits Wallet, Developer Sale) are the design reference; her Intuit portfolio deck inspired the layouts but is no longer the source. She wants every project page to follow the same section order, the same layouts and the same plain wording. Content still lives in Notion; the generator (`generate.js`) turns Notion shapes into components; the CSS is at the end of the project-page block in `style.css`.

### Page order (no Bottom line any more)
1. Italic subtitle, date mention, hero image (no caption, not clickable).
2. `TL;DR: sentence. sentence. sentence.` (one paragraph, three columns in a box).
3. `## The problem | <short title>`
4. `## Approach | <short title>` with `### Design principles` inside it as cards, plus an optional `### Exploration | ...` screen.
5. `## Solution | <short title>` with the screens.
6. `## Delivery | Working with the team`
7. `## Impact & next steps | <short title>` (App Review, AI Credits) or `## Results & Impact | ...` followed by `## Next steps` (Installations).
The "Last updated" line, side menu and More work are generated. The side menu lists the labels only (text before the " | ").

### Notion shape -> what the generator builds
| In Notion | Result |
|---|---|
| `## Label \| Title` | small uppercase label above a large title (`.proj-h2`) |
| `### Label \| Title` | same, smaller (`.proj-h3`), used for sub-sections |
| Problem: columns, left = statement paragraphs (plus images), right = `### Rows heading` + bullets | `proj-prob`: statement 2/3 (body style), plain bullets 1/3. Images placed in the left column sit side by side under the text |
| Approach: columns `### Research process` bullets \| `### Pain points` bullets | plain bullets, 2/3 + 1/3 (`proj-dc-even`, App Review) |
| Approach: columns, left = statement + bullets, right = `### Heading` + images | bullets 2/3 + images 1/3 (Installations) |
| Approach: columns, left = statement only, right = `### Heading` + bullets | statement 1/3 + plain bullets 2/3 (`proj-dc-lead`, AI Credits) |
| `### Design principles`, a bridge line, then bullets `**Title** sentence \| Tag` | numbered cards, full width, 3 or 4 across (2x2 under 1100px, 1 column on phones) |
| `### Product areas`, bullets `**Title** what it is \| bold line` | 2x2 area cards (App Review) |
| Solution: columns, left = one image, right = bullets (optional `### The principle in action` + a paragraph) | screen 2/3 + text 1/3 (`proj-shot`) |
| Solution: columns, each = image then bullets | two screens with text under each (`proj-shot2`) |
| Columns of images with captions (2, 3 or 4) | equal 3:2 boxes, smaller screens sit on grey so captions line up |
| Delivery: columns `### Process` bullets \| `### Challenges` bullets | plain bullets, half and half (`proj-dc`) |
| Impact: lead paragraph, bullets `**Label** sentence`, italic bullets = quotes, `### Next steps` (or a `## Next steps` after) | lead 1/3 + labelled rows 2/3, Next steps is the last row (`proj-results`) |
| Widget (AI Credits only) | injected by generate.js next to the Solution list, caption "Use the top selectors to see more wallet states" |
Bullets (and Impact rows): a bold lead then the sentence, `**Lead.** sentence`. In this table "rows" means the Impact rows only; everywhere else the list is a plain bullet list (see "Bullets or dividers" below). Pipes in Notion text show as `\|` when fetched; that is normal.

### Bullets or dividers (her rule, 2026-11-04)
Plain native bullets in The problem, Approach and Delivery (no divider rows). Divider rows only in Impact (`proj-results`: a lead plus labelled rows, Next steps as the last row). In generate.js plain bullets are opt-in per slug: the flags of `buildDeliveryColumns(html, approachBullets, approachEqual, deliveryBullets)` and `buildProblemColumns(html, statementLead, preserveBullets, gallery)` in `projectPage` list the slugs; the older default still builds divider rows for the 11 unconverted pages. Developer Sale has its own branch (`proj-split`).

### Reference pages (the four redesigned projects)
| Page | Notion ID | Use it as the example for |
|---|---|---|
| App Review Platform | 71024356b51b4ce8b46c21fa3a442020 | Problem with screens in the left column, Approach in two columns plus principle cards, product area cards, many screen groups under title-only h3s, 3-up screen rows, Process and Challenges, results rows |
| Installations | 31135a9ccf7a80358e3cead5465c89f8 | `proj-shot` and `proj-shot2` (text and screen), a heading written inside the text column, quotes in Problem and Impact, edge cases 3-up, the labels "Delivery" and "Results & Impact" |
| AI Credits Wallet | 31135a9ccf7a804caf72da07638205bc | the interactive widget beside Solution, statement 1/3 + rows 2/3, principle cards under the widget |
| Developer Sale | 17d35a9ccf7a80c69ceafb3f7973485a | a project with no deck: Approach as one paragraph plus a 3-up screen row, Solution title and text in one half with a screen in the other (the `## Solution` heading written inside the second column), title-only h3 subsections, a 4-column screen row, a screen inside the Impact rows under Next steps (`.pr-shot`), plain-bullet Delivery |
| AI Review Reporting | 31135a9ccf7a80bdad92eff1f90e6ecf | a small, unshipped project with no deck: The problem as half text + two old screens, Approach and Solution as screen 2/3 + title and text in the third, a 3-up screen row under a title-only h3, Delivery as one line plus Challenges |

Page-specific layout lives in `projectPage` slug branches and in CSS scoped with `.proj-content[data-project="<slug>"]` (end of style.css). Say so when you add one: it must not leak to other pages. Title-only h3s are listed per slug in `subsectionTitles`; `### Label | Title` gives a small label above the title instead.

### Look (tokens)
- Fonts: **Plus Jakarta Sans** for titles, card numbers and card titles; **Roboto** for everything else. The site loads only these two (older notes said Inter: wrong).
- Body 16px, `#555`; bold lead in rows `#0a0a0a` 600. Min font size 14px.
- Section label 14px uppercase, letter-spacing 0.07em, `#555`. h2 title 36px Jakarta 700 (28px on phones). h3 title 28px. Plain h3 20px 700.
- Cards and boxes: 0.5px `#d0d0d0` border, 8px radius, white. Greys `#f5f5f5` (behind screens). Principle cards: number 48px/700, title 18px/600, text 15px, tag as a 14px uppercase pill. Area cards: title 20px/700.
- Space: one 12-column grid with a 32px gutter. Splits that line up: 6+6, 4+4+4, 3+3+3+3, 8+4, 4+8. Section headings have 96px above (64px on phones). The TL;DR box reaches 40px past the text column so its columns sit on the same lines.
- Spacing between stacked screens 32px.

### Screens and captions
- Every image except the hero has a caption: `Label - what it shows` (older captions use a bold label and a colon, also fine). No em dashes, no trailing period needed, lowercase after the hyphen. Write captions from what the screen shows, never invent features (the OLD review tool had no comments).
- Equal boxes for screens in a row; do not fight it with per-image CSS.
- Use her newest screens (screenshots she sends, Figma, PDFs in Drive). If a chat image is not saved on disk, ask her to send the file again. Convert webp to png with `sips -s format png`, upload to Notion (below).
- Privacy: crop or blur customer names, emails and shop URLs. The workaround screenshots on Installations are cropped on purpose.
- Numbers: Rounded percentages and multiples are fine ("about 60%", "about 8x", "more than doubled"). Never dollar amounts or exact counts (subscriptions, apps, developers).

### Content rules learned
- No orphans: see Hard rules. Check every heading, caption and bullet at 1440px and 375px before reporting.
- Labels are the site's section names (Approach, Solution, Delivery); the titles are short plain descriptions written from her sources and shown to her as unconfirmed.
- Use her wording, fixing only grammar. Do not describe things her sources do not say (collaborator wallet stays out of Solution, "5 credits" left out).
- If two sources disagree, ask her; she answers short ("saved views shipped by me", "upgrade rate improved").
- When in doubt, copy the layout of the closest reference page.

### Working method and pitfalls (read these)
- Notion tools: `update_content` can change text and image CAPTIONS (match the caption text), but cannot match or move image blocks and cannot match text containing the bar character reliably (`## Approach | ...` is auto-corrected, fine). Moving, adding, removing images = `replace_content` with the FULL page, every image ref exactly as fetched (`notion-file-block://...`) or `file-upload://<id>` for new uploads. NEVER send a partial page to `replace_content` (it wiped the Installations page once; recovered from the last full text and the image cache in `dist/images`). Fetch first, edit the fetched text, send all of it.
- New image: `notion-create-file-upload` -> POST the file to the returned URL with the returned `authorization` header (`curl -F file=@path`) within about 20 minutes -> reference `file-upload://<id>`. After it is attached the page shows a normal `notion-file-block` ref.
- Back up a page before restructuring one with images: duplicate, move the duplicate to the workspace root, title it BACKUP (backups from 2026-10-22 exist for AI Credits and Installations; App Review older ones from 10-13/14).
- Heading edits that match "## The problem" also match "### The problems ..." (substring). Use `## The problem\n\n<columns>` as the old string.
- Preview: serve a COPY of `dist/` with `scratchpad/nocache_server.py <port> <dir>` (Cache-Control: no-store). Plain `python3 -m http.server` let her Chrome show old pages. Give her the new port. Check at 1440px and 375px.
- Pasted chat images are only sometimes saved on disk (`.../images/N.png`); if missing, ask her to send the file again.
- generate.js: shared helper functions sit above `projectPage` (`splitRules`, `buildAreaCards`, `buildResults`, `buildRowColumns`/`buildDeliveryColumns`, `buildProblemColumns`, `markShotLayouts`); the AI Credits widget block is at the top of `projectPage`. A heading written `Label | Title` is turned into spans at the end of `projectPage`, AFTER the side menu is built; any regex that looks for a section heading must allow text after the label (`[^<]*`).
- Homepage: no separate featured section since 2026-10-31. Featured projects (`featured: true` in PROJECT_META) render as the first, bigger rows of the project list (`.row-feat`). Developer Sale was un-featured on 2026-10-22.
- (OUTDATED 2026-12-18: the About me box, and its Latest fact, are no longer on the home page.) Homepage About me snippet (2026-10-31): below the project list, above the footer, following board F in "Portfolio: More Projects". Title, About link, and three labelled facts live under `## About me` in the Notion Homepage page; summary comes from the first paragraph of the Notion About page. Facts use `Label: value` bullets, with Latest linked to its Notion project page. Generator rewrites Notion links to local URLs. Box has a 0.5px #d0d0d0 border, 8px radius, 24px padding and no box hover effect. Text stacks above facts at 960px, dividers disappear, and facts stack vertically on narrow phones. About, View and previous/next project links stay blue and underline their text only on hover; arrows stay without underline.

### Where each page stands (all LOCAL, not pushed)
- App Review Platform: fully converted (problem with old-tool screens and flowchart, Approach rows, three principles, product area cards, delivery, results). 21 figures.
- Installations: converted (problem, Approach with workarounds and Exploration, Solution screens with captions, delivery, results). Saved views shipped by her, added to Process and Results. 15 figures.
- AI Credits Wallet: converted (problem, Approach rows, four principles, Solution with widget and two screens, delivery, results). Upgrade rate improved: CONFIRMED by her. 6 figures.
- The other 11 project pages: NOT converted. The new 12-column grid and equal screen boxes apply to them already, nobody has looked yet.
- TL;DR boxes: when the TL;DR has exactly three sentences, the generator adds the deck's labels THE PROBLEM, PROCESS, THE RESULT above them (`.proj-tldr-col-label`, 14px uppercase Roboto #555). Write the three sentences in that order (what was wrong, how it was worked, the outcome).
- 2026-10-22 late: she said "ok" to my recommendation, so the unshipped "Credit-flow mapping" screen was REMOVED from AI Credits (Behind the scenes now shows only the Implementation screen; it is in the Notion backups). Installations Next steps now use the deck: "Contacts, an account view and cancellation reasons." (the page's older roadmap list and the "not enough developers were exposed" line are gone). The other 11 project pages: she said LATER.
- 2026-10-26, Installations images (LOCAL, not pushed, Notion already changed): hero, Default view, Missing data and Full columns replaced with her newer screenshots (the new Missing data shows two tooltips, so its caption now says "tooltips explain an empty email cell and what the version column includes"); the "Empty columns" screen was removed from Edge & empty states (it duplicated Missing data), so that row has three screens. Page has 14 figures. Preview server now: `python3 nocache_server.py 8793 <copy of dist>` from the scratchpad.
- 2026-10-26, header scroll transition made more subtle (LOCAL, not pushed, style.css only): every part now eases over 0.45s (was 0.2 to 0.25s), the site header keeps more padding when condensed (22px, was 14px), the project title shrinks to 30px (was 22px) with no upward jump, and on wide screens the header, title bar and side menu cross-fade over 0.45s instead of switching. Change the single value `0.45s cubic-bezier(0.4, 0, 0.2, 1)` in those rules to tune it.
- 2026-10-31, the topbar uses the same narrow horizontal inset across the homepage and project pages and keeps its size and name/role visible on scroll; desktop previous/next project links hide once the contents rail appears on scroll (`style.css`).
- 2026-10-31, mobile project titles keep the desktop font weight; featured titles retain their dark color and do not shift when touched (`style.css`).
- (old open line follows) Open: the unshipped "Credit-flow mapping" screen on AI Credits; Installations next steps vs the deck's; a summary of what a push makes live (global rule: warn first, push only on her word).

## Goal
Make every project page more impressive for hiring managers and recruiters. Target role: full-time product design role, with AI and code involvement, not Figma-only.

## Hard rules (from CLAUDE.md and Avigail)
- **Always give her the local link** (her rule, 2026-11-05): every time you change something locally, end the reply with the preview URL of the page you changed (for example http://localhost:8801/projects/developer-sale.html), and make sure the server is running and serving the latest copy. Restart it if you copied dist again.
- **Title inside its column** (her rule, 2026-11-05): in any column layout (third + two thirds, halves, 4 + 8) the section title (`## Label | Title`) is written INSIDE the text column, never above the block, so it wraps within that column. Keep the title short enough for a third (a few words). The h2 and any `### Design decisions` inside a `proj-shot` text column need scoped CSS (title style, not the small uppercase label); copy the `developer-sale` rules under `.proj-content[data-project="<slug>"]`, or the heading renders as a small uppercase label (the Reviews Revamp glitch).
- **No orphans** (her preference, 2026-11-04): never leave one word alone on the last line of a heading, subtitle, caption, bullet or paragraph, at 1440px and 375px. The CSS already balances titles and subtitles (`text-wrap: balance`) and tidies body text (`text-wrap: pretty`). If a line still ends on one word, join the last two words with a non-breaking space (`&nbsp;`) or reword slightly; do not change the meaning.
- No em dashes or en dashes in any copy, captions included. Use a comma, colon, period, or a plain " - " like the other captions on the page.
- Numbers: Rounded percentages and multiples are fine ("about 60%", "about 8x", "more than doubled"). Never dollar amounts or exact counts (subscriptions, apps, developers). Years and dates are fine.
- No hype words ("amazing", "strong growth"). Say what happened.
- No line of copy ends on a single word (English widow rule).

- Subtitles and captions are short and do not repeat their title.
- Do not describe screens she did not design. Ask first.
- Never invent facts. If a claim needs data she has not given, mark it as an open question. Only claim what her sources support (the page, the CV, her Drive decks).
- She reverses decisions quickly. 
- She makes many small changes so you should make the change locally and ask if she wants to make more changes or push it. 
- pushing means she wants it to go live
- only change things when she asks for it. she may just ask a question

## How she wants copy written (learned on App Review Platform)
- Plain and exact beats "important-sounding". She rejected a version with ownership verbs ("Made two structural calls", "I started with the people doing the work") as AI slop. Specific facts (shadowing, Docs audit, weekly syncs, bug hunt) carry the weight.
- Avoid: parallel bullets that all open the same way, self-narrating lines, canned closers.
- Say causes accurately. "It was no longer updated, so no one used it, and with no one using it, nothing got fixed" (a loop), not "because".
- Name real tools and facts she gives (Docs and Sheets, who used which).
- Lists that explain decisions: start each item with a one-word goal in bold (Order, Continuity, Consistency, Faster, Scale, New status, Familiar), then what was done. Numbered, in priority order. Goal order follows the pain points from Research. The UI system bullet goes last.
- Drop what the images already say (the numbered list of four areas was replaced by one line, because the captions name the areas).
- Put a short "Click any image to see it bigger." line before the first image group.
- Put screens that prove a claim next to the claim (two review screens under the Redesigning list), and duplicates are fine.
- Tagline: only what her sources support. Trimmed "and time to publish" because her deck only supports "review cycles".
- Wix App Market: write the full name on first mention so the tooltip appears.
- For a "wdyt" question: recommendation, then wait. Apply only on her word.
- A pasted line with no instruction: ask one short question.
- Replies stay short (her request 2026-10-14): what changed, what is open, one next question.
- Layout taste: captions below images; sub-headings bold Plus Jakarta Sans; body text in the body font (Jakarta only for titles); plain bullets, no dividers or arrows; no toggles for her screens (she cuts screens herself); yellow boxes only for principles and the seven design points.
- "mm ok" means yes. "mm no" or "no no" means drop it and do not re-pitch variants.

## Workflow
1. Content lives in Notion (Avigail Bahat Portfolio CMS). Page IDs are in CLAUDE.md. ALL content edits go in Notion, never only in generated files.
2. Edit the Notion page with the smallest possible change (update_content, not replace).
3. Regenerate: `node generate.js <slug>`. NOTE: it rebuilds all of dist/ whatever the slug, so other files in git status change too. An image download can fail on a network blip: rerun it and check that `<img src>` points to `../images/...` and not an amazonaws URL.
4. ALWAYS show her a local preview of the real clickable page: copy dist/ into the session scratchpad, serve it with `python3 -m http.server <port> --directory <copy>`, verify it returns 200, open the page in the browser pane, and say the URL. Do this after every page edit, without being asked. Also check mobile (375px) for anything layout related.
5. NEVER commit or push without her explicit go, and warn her first (global rule): say what changes on the live site. Deploy runs on push only.
6. Before committing, `git diff` for edits that are not mine (Codex may edit the same repo). Stage only files for this work.
7. Backups: before restructuring a Notion page with images, duplicate it (notion-duplicate-page). A duplicate created inside the CMS parent would be published as a project, so MOVE it out immediately (notion-move-pages to the workspace) and title it BACKUP. App Review Platform backup (2026-10-13, before the sections were reordered): https://app.notion.com/p/3f835a9ccf7a815aba62d4a8bee5aae7
8. Notion image blocks cannot be duplicated by reusing the same `notion-file-block://` reference: Notion MOVES the image and leaves empty columns. To show an image twice, upload a copy (notion-create-file-upload, then POST the file with curl, then reference `file-upload://<id>`). Check the original place still has its image after any edit with images.
9. Text edits: `update_content` with an exact old_str (fetch first, text may have changed). It CANNOT match uploaded image blocks by their notion-file-block URL ("no matches found"). To move or remove image blocks, take a BACKUP duplicate, fetch the page, and use `replace_content` with the full fetched markdown (keep every notion-file-block source exactly), then compare the image list before and after.

## Site features built (all local, not committed unless noted in the decisions log)
### "Last updated" line
- Under the Bottom line on the 12 project pages. Not on the homepage, not on About.
- Date = the page's last edited time in Notion, per page (generate.js, `lastEdited`). Format "Last updated 12 October 2026". Style: `.proj-updated`, 14px, #555.
- Any edit to a Notion page moves its date to that day. Dates are not set by hand.

### TL;DR box
- In Notion: a paragraph that starts with "TL;DR:" right above "The problem". The generator turns it into a box, one column per sentence (up to three; more than three are grouped into the first column). Stacks on mobile below 768px.
- Design comes from her Claude Design canvas "TLDR Box", variant F (https://claude.ai/artifact/X2mu6Bduiss86nDbkyXrwL). Label 14px uppercase #555, text Plus Jakarta Sans 500 (20px, 18px in 3 columns), 0.5px #d0d0d0 border, 8px radius, 40px padding.
- Three sentences is the default (decided 2026-10-12): what was done, how it was reached, the outcome. Two sentences render as a narrower centered block (760px max).
- Documented in the site design system page (Components, Typography, changelog) and in her Claude Design system "Avigail Bahat Site" (https://claude.ai/artifact/Wbabefj5U36if6bVvuyfP9, TldrBox spec updated to one to three sentences, version 6).
- Used so far: App Review Platform only. Add one to each project page as it is worked on.

### Headings and tab titles
- Project page section headings (h2) use Plus Jakarta Sans, site-wide (style.css `.proj-content h2`).
- Browser tab titles use " | " instead of an em dash (homepage, project pages, design system page).

### Tooltips on key terms
- Defined in `TERM_TIPS` in generate.js and injected by `injectTooltips()` on project pages: Wix App Market, Business Manager, Wix Blocks, Wixel, Wix.
- Matching is on the exact phrase, so "App Market's" alone gets no tooltip: write "Wix App Market".
- Only the first occurrence of each term per page gets the tooltip.
- To add a term, add a key to `TERM_TIPS`. It applies to every page where the phrase appears, so check the other pages.

### Principle cards and Results rows (built 2026-10-20, LOCAL, not committed; layout taken from her Intuit portfolio deck "Intuit Portfolio Presentation", Claude Slides artifact https://claude.ai/artifact/QAgonQkDu6qAyyNnAp5Fws)
- Design principles as numbered cards: in Notion, under `### Design principles`, an optional bridge line, then a list whose items read `**Title** sentence | Tag`. `splitRules()` in generate.js turns it into `.proj-rules` cards (number, title, sentence, tag pill). If the list sits in a two-column block with Research, the cards leave the column and run full width under it. 4 across on wide screens, 2x2 under 1100px, 1 column on phones. On AI Credits (text sits beside the widget) cards are one column.
- Results as a lead plus rows: in Notion, under the h2 "Results..." or "Impact...", a lead paragraph, then a list of `**Label** sentence` items (italic items become quotes), and the next steps either as `### Next steps` inside the section or as the `## Next steps` section right after it. `buildResults()` makes `.proj-results` (lead and quotes on the left, labelled rows on the right, Next steps as the last row). A section without bold-labelled list items is left alone, so other pages are unaffected.
- Applied to App Review Platform, Installations and AI Credits (Notion text edited, not the full shortened drafts). Titles on Installations and App Review stay in her page wording; tags are from the deck where it had them, otherwise one word chosen by me (Familiarity, Clarity, Relevance, Compliance, Flexibility), confirm.
- Open: AI Credits "Upgrade rate improved" row is in her deck, not confirmed for the site (item 4); AI Credits Bottom line still says "no support tickets" (item 1); App Review "Shorter cycles" row says fewer rounds and shorter rounds (deck wording); Installations next steps text unchanged from the page while the deck lists Contacts, an account view and cancellation reasons; saved views delivered or next step is unanswered. The deck's "5 major apps" is NOT used (no numbers). Decks on the site are not synced with these edits (App Review deck unchanged).
- Side menu: Installations no longer lists "Next steps" (absorbed into Results).
- 2026-10-22, AI Credits: the principle cards now run full width (4 across) under the widget row, and "Impact & next steps" sits last, after the screens and before Bottom line (her call: "impact should be last"). generate.js splits the widget grid at the Design principles heading. Screens still have no h2 of their own on this page (they sit under Process in the menu): ask before adding a "Solution" heading.

## Side menu on project pages (deployed 2026-10-13, commit 468739a)
- Left margin, fixed, wide screens only (min 1200px wide and 820px tall), hidden on mobile. Built from the page headings in generate.js (ANCHOR_NAV, every project page), styled in style.css (end of file), behaviour in script.js (end of file).
- Items copy the App Review deck side nav: number and label, grey #555, hover light grey background only (text stays grey), selected #0a0a0a weight 500, no radius, no transition. The site's "nav a" styles are reset for it.
- Top of the menu: Avigail Bahat with the role line (same style as the top bar, leads home), then the project name in Plus Jakarta Sans (hover shows "Back to top").
- Before scroll the menu is hidden. After about 104px the site header and the sticky title bar hide and the menu appears. Previous and next project links sit at the bottom of the margins.
- Pages with fewer than 3 h2 list their h3s instead (App Pricing Page: five numbered features plus Bottom line). Pages with fewer than 3 items get no menu.
- Tried and removed: sub-sections in the menu (Research, Design principles under Approach).
- Fixes that apply to every project page: the title's bottom line no longer flashes black, the subtitle no longer jumps left on scroll, the tags row hides on scroll, lightbox captions are white.
- Not checked in a real wide browser: AI Credits (custom layout) and the thin menus on the older pages.

### Scroll-linked title and contents rail (2026-10-26)
- Replaced the threshold-triggered desktop side menu on generated case studies with a scroll-linked rail. `.title-block` fades and lifts over 250px; `.toc` fades/slides into the left margin shortly after the title starts fading. The selected section is tracked by IntersectionObserver (`-20% 0px -70% 0px`); there is no reading-progress line.
- Top navigation stays visible. Desktop title remains in normal flow so the hero and TL;DR do not shift. Rail is hidden below 1200px and the title stays visible. Reduced motion disables transforms. TOC anchors remain real links and become keyboard focusable as the rail appears.
- TOC uses the original 190px rail width, numbered list, and padded selected/hover rows. Its right edge clears the article at 1440px.
- Code: markup in `generate.js`, styles in `style.css`, scroll behavior in `script.js`.

## Source of truth for claims
- CV file: /Users/avigailb/Library/CloudStorage/GoogleDrive-avigailba@gmail.com/My Drive/01 Avigail/Avigail Bahat CV.pdf
- Interview deck for this project (Hebrew): Google Slides "App Review System - Melio" in her Drive. More decks like it may exist per project: search Drive before writing impact.
- CV facts: Title Senior Product Designer (site notes say Senior UX Designer: confirm which). Developer Center: sole designer for 5 years, owned the monetization experience (pricing, free trials, payouts, refunds). AI Credits Wallet: designed for free and premium users, shipped across three platforms. Internal Reviews: rebuilt from the ground up, review cycles faster, still in use. App installation data: owned the first installation data page from concept and design to shipped code. Summary: hands-on with code through AI tools.
- No numbers exist for time to publish anywhere (repo, git history, Notion, Drive). Do not invent them.

## Cross-site findings (open)
- 66 em dashes were live across the four featured pages, almost all in image captions (`**Title** — text`). Fixed only on App Review Platform (in Notion). The generator does NOT strip them. Options: fix every caption in Notion, or change the caption separator once in generate.js.
- Featured order on the homepage differs from the list order. Names inconsistent (Internal Review System now "App Review Platform"; AI Credits / AI Credits Balance; casing of Page/page).
- Homepage lede is generic and has no AI or code signal. Proposed: "I'm a senior product designer with 10+ years at Wix, designing developer platforms, monetization experiences, and AI products. I work hands-on with code through AI tools, close to product and engineering." Not approved yet.
- Impact sections across pages stack vague intensifiers (significant, strong, rapidly). Rewrite in plain words.
- Only 12 of 14 known projects are on the homepage (Development Site Creation and Custom Element Settings missing). Ask if intentional.
- CV claims missing from pages: "sole designer for 5 years" (Installations, Developer Sale, Internal Reviews), "concept and design to shipped code" (Installations, buried), "shipped across three platforms" (AI Credits, buried, and tagline says "three products"), AI/code (AI Credits only in a caption).
- The header year on project pages is the project date (App Review Platform shows 2022), not the Notion date. Leave it.

## Standard page structure (use this order on every project page; final on App Review Platform 2026-10-14)
> SUPERSEDED by "DECK-STYLE PAGE SYSTEM" (page order, no Bottom line, deck shapes). Kept as history. The generic rules below it (facts only from her sources, short replies, preview before push) still hold.

All of it is written in Notion. Headings are plain `##` (section) and `###` (sub-heading). Old names: Process is now Approach plus Solution, Impact is now Impact & next steps, the old Screens section lives inside Solution.

| # | Heading | What goes in it |
|---|---|---|
| 0 | Title, italic subtitle line, hero image | Subtitle states the outcome in one line. The hero image is not clickable (automatic). |
| 1 | `TL;DR:` (no heading) | Three sentences, one per column: what I did, how I got there, the outcome. Either one paragraph starting "TL;DR:" or a "TL;DR" line followed by three paragraphs (the generator handles both). |
| 2 | `## The problem` | First sentence names the problem. The cause (state loops as loops). The consequence as bullets. Ends on what we noticed that the outcome answers. |
| 3 | `## Approach` | A two-column block: `### Research` (what you did, then the pain points as bullets) next to `### Design principles` (one bridge line, then the principles in her words). Text only in the columns. |
| 4 | `## Solution` | Everything visual, in this order: `### Redesigning the platform` (numbered goal-first list, then ONE image, caption says a second tab shows the previous report); `### Deciding on the product areas` (one line, the four area images, "Click any image to see it bigger."); then the full screens grouped under `###` with short captions. Long groups may be toggles (Publish flow and Team management are). She does NOT want more toggles: she removes screens herself. |
| 5 | `## Delivery` | One paragraph for delivery (syncs, bug hunt and its finding), then `### Challenges` with two or three bullets. |
| 6 | `## Impact & next steps` | Bold first sentence, then what changed (rounded percentages or multiples where she has them). Then `### Next steps`: one or two sentences, only facts she gives. |
| 7 | `## Bottom line` | One or two sentences, personal voice. Plain paragraph, not styled as a quote. |
| auto | Last updated line, More work, side menu | Generated. Do not write them. |

Why this order: the story and the result come first, then the long visual section; headings are grouped so the end of the page is not four tiny sections.

Rules for whoever builds a page:
- Use only facts from the page, her CV, her Drive decks, or what she says. If a section has no source, ask one question; do not invent. (Role and team: she declined a role strip.)
- Keep her wording when she writes it herself. After two "no" answers to proposals, ask for her exact line.
- Write "Wix App Market" in full on first mention so the tooltip appears.
- Captions: `Label - what it shows or lets you do`, lowercase after the hyphen, no trailing period, shown BELOW the image.
- Check the page in the local preview at 1440px and 375px. Do not push without her explicit go, and say what the deploy will make live.
- Keep replies short: what changed, what is open, one next question.
- Notion image blocks: see Workflow items 7 and 8.

## Case study checklist (Product Design Case Study Cheatsheet, saved 2026-10-13)
Use it as a final check on every project page. It is generic advice, so the "Our rules" column wins where they conflict.

**Structure (in order)**
| Section | What it should answer | On our pages |
|---|---|---|
| Summary | Quick overview of what you achieved, summarize the impact | TL;DR card |
| Problem framing | What is the problem, why does it matter, what data supports it | The problem |
| Role and team | Your role, what the team looked like | Skip the role strip (declined on App Review). Name the PM, engineering, writers in the text |
| Approach | Your strategy, any research | Process: Research, Design principles |
| Challenges | Unexpected challenges with your team | Principles and Delivery. Installations removed its constraints section on purpose |
| Solution | What you came up with, shown with mockups | Screens |
| Results and impact | What the results were, actual change in KPIs if you have them | Impact. Rounded percentages and multiples, no dollars or counts |
| Next steps | What you plan to do next, and why | Often missing. One sentence is enough |

**Ground rules:** create a story. Optimize for scanning. Clear headings. Just enough process. Keep it polished. Quality over quantity.

**Avoid:** design thinking diagrams, many sketches or wireframes, lorem ipsum placeholders, angled device mockups.

**Scan test:** a hiring manager will skim it quickly. Does it pass the scan test?

**Our rules over the cheatsheet**
- Numbers: Rounded percentages and multiples are fine ("about 60%", "about 8x", "more than doubled"). Never dollar amounts or exact counts (subscriptions, apps, developers).
- No marketing tone. Plain, factual, first person. Do not copy the "Helping [company] achieve X by Y" headline format.
- Never delete screens. Too many screens: put them in a toggle, like "Publish flow" on App Review Platform.
- Format: our site is the high-effort version. Ignore the format ranking.

**Per-page status against the checklist (2026-10-13)**
- App Review Platform: all sections present as headings (2026-10-13, local): The problem, Approach (Research, Design principles), Delivery, Challenges, Results and impact, Next steps, Solution (decisions, redesign list, and all screens), Bottom line. The deck has Challenges (tagged Delivery) and Next steps too, and keeps results at the end. Generator: a plain "Solution" or "Screens" h2 stops the auto-injected "Screens" heading.
- Installations: Summary, Problem, Approach, Solution, Impact present. Next steps removed (roadmap lines dropped as duplicates), Challenges only in principles, 13 screens (consider a toggle for edge and empty states).
- Other pages: not audited yet.

## Site reference by page type (moved here from CLAUDE.md on 2026-10-14; this file is now the single place for structure)
Verified against the generated site on 2026-10-14. Where CLAUDE.md was out of date, this section wins.

### How the site is built
- Content is written in Notion (parent "Avigail Bahat Portfolio (CMS)"). `node generate.js` (or `node generate.js <slug>`, which still rebuilds everything) fetches it and writes `dist/`. Pushing to `main` runs GitHub Actions, which rebuilds from Notion and deploys to GitHub Pages (avigailba.com).
- Files: `dist/index.html` (homepage), `dist/about.html` (About, CV and contact), `dist/contact.html` (redirect to About), `dist/design-system.html` (password-gated), `dist/projects/<slug>.html` (one per project), `dist/queuewe/` (separate take-home deck), `style.css` and `script.js` (shared, single files), `generate.js` (generator), `prompts/` (reference).

### Every page
- Header: sticky, condenses on scroll past 40px (`overflow: hidden` must be on the base `.avail-dot-wrap`, not only on `.scrolled`). Name and title on the left, nav on the right: "Projects" and "About & Contact" (there is no separate contact page; `contact.html` redirects).
- Footer: black, "Open to new work.", tags, email, LinkedIn, Design system link, "Built using Notion & Claude".
- Tab titles: `<Page name> | Avigail Bahat` (home: `Avigail Bahat | Senior Product Designer`).
- Mobile: hamburger opens a slide-in panel; filters become a dropdown.

### Homepage (index.html)
1. Header.
2. `.home-band` (48px side margins since 2026-11-06; 20px at 768px and below) containing, in order:
   - Hero word drum (`.hero-drum`, since 2026-11-06; design: "Hero · Giga + word drum" in her Design canvas). Three lines in Plus Jakarta Sans 400, #555, up to 72px (sized so the longest line fits between 48px margins); the bold black role on line 1 and the phrase after "working" on line 3 change one after the other with a spring motion (script.js, since 2026-11-29): the old phrase slides up and fades, the new one springs in from below with a soft bounce (copied from a React "animated hero" component she picked, spring stiffness 50, damping 10; no React added); going back to the first sentence runs the other way. Text comes from the Notion Homepage page, section "## Hero": paragraphs are the lines with `{role}` and `{focus}` slots, bullets are the sentences as `role | focus`. No Hero section means the old tagline paragraph shows as `.lede`. Phones and tablets (≤900px): lines wrap and the phrases fade. Reduced motion: the phrases fade instead of rolling. 56px above, 104px below (24px and 56px on phones). No button.
   - All work: header with filter buttons (All, Developer, Monetisation, Internal, CMS; a dropdown on mobile), then project rows (number, title, subtitle on hover, every category badge, "View"; no year, no star). Featured projects are the first rows and are bigger (`.row-feat`: Jakarta title, subtitle always visible); they filter like any other row. List order is PROJECT_META key order (`FEAT_ORDER` is no longer used). Regular rows get a random hover colour pair on load (script.js); featured rows keep their category colours. Rows are an accordion that opens via script.js. When a Notion page is renamed, also change its title in `PROJECT_META`.
3. Footer.

### About page (about.html)
Built by `aboutPage()` from the Notion page "About & Contact" (ID in the table below). Current order: CV head (name, email, LinkedIn, CV download) then Summary, Key Achievements (4 items that mirror the featured projects), Experience (6 entries, year column plus content), Education, Tools. CLAUDE.md's old order (bio, Contact, Education, Experience, Skills) is obsolete. Known stale text: Key Achievements still says "Internal Reviews system" (now "App Review Platform"); the CV title is "Senior Product Designer".
- Experience uses Notion column layout (year in the first column, content in the rest). The generator turns year lines (`2025→2026`) into `notion-years`, `<strong>Company</strong>` plus a short role into `Company · Role`, and `col-layout` columns into the `.cv-row` / `.cv-col-year` / `.cv-col-content` grid (100px + 1fr, 32px gap).
- Standalone link paragraphs become contact links (`.about-contact-inline`, 14px / 500, blue, ↗ external or ↓ for Google Docs).
- Content width 720px (`.about-notion`).

### Project pages (projects/<slug>.html)
- Content structure: see "Standard page structure" above. Page chrome (generated): title block with year and category tags, subtitle, left side menu (numbered sections, wide screens), prev/next project links, then content, Last updated line, "More work" (4 other projects as rows).
- Lightbox: every content image except the hero opens full screen. Mobile: swipe left/right (40px threshold) and tap left/right half to navigate; the bare overlay closes on desktop.
- Row tokens (`.row`, `.row-wrap`, `.num`, `.row-title`, `.rsub`, `.row-year`, `.row-arr`, `.cat-tag`, `.feat-tag`) are defined once in style.css and shared by the homepage list and the More work rows. Never redefine them per page. `.row-wrap` starts at `max-height: 120px` on project pages and `0` on the homepage.
- Project page CSS essentials: `.proj-main` padding `0 clamp(40px, 20%, 240px)`; `.proj-content` no max-width; sub-headings (h3) Plus Jakarta Sans 20px / 700; captions below images; hero image not clickable.

### Design system page (design-system.html)
- Password-gated page generated from arrays in generate.js (`swatches`, `typeRows`, `spacings`, `changelog`, plus hand-written component blocks).
- Sections in order: Colours, Typography (numbered type scale), Spacing, Components (Desktop and Mobile tabs: Work item row, Filter buttons, Nav links, Project nav buttons, More work CTA, TL;DR box, Lightbox controls, Footer tags, Section label, Hamburger, Slide-in menu, Work row mobile, View buttons, Filter pill and dropdown, Featured card mobile), CSS variable reference, Changelog (newest first).
- When you add or change a component or style: add the component block, add or edit its type-scale row, add a changelog entry (date, what changed). The same TL;DR component is also specified in her Claude Design system "Avigail Bahat Site" (https://claude.ai/artifact/Wbabefj5U36if6bVvuyfP9, TldrBox, one to three sentences); update both.

### Global design rules (layout, colors, type, writing)

#### Layout
- **Horizontal padding: `clamp(40px, 20%, 240px)`** on header, footer, inner pages, project pages, more-work section.
- Homepage uses `.home-band`: `width: 80vw; max-width: 80vw; margin: 0 auto` — contains lede, work-header, and list (no feat-grid since 2026-10-31). At ≤960px resets to `width: 100%` with clamp padding.
- `.feat-grid` also has `width: 80vw; max-width: 80vw; margin: 0 auto; overflow: hidden` — both the band and grid are 80vw so they share the same left edge. Featured cards are one-column horizontal rows, with the subtitle directly below the title.
- Inner pages (about, contact): `.inner-content` has `max-width: 720px`. Project pages: `.proj-content` has no max-width (wide layout is intentional).

#### Colors
- `--ac: #0a0a0a` — primary/accent (text, hover backgrounds)
- `--border: #d0d0d0` — all borders
- `#555` — **single gray token** for all muted/secondary text: labels, numbers, subtitles, nav links, badges, years, arrows, captions, body copy. Do not use #444, #222, #bbb, #999, #767676, or #888 for text.
- White: `#fff`

#### Typography
- **Titles** (`.feat-title`, `.proj-title`, `.lede`, `.footer-statement`): `Plus Jakarta Sans` — weights 300–800
- **Body/UI** (everything else): `Roboto` (CORRECTED 2026-11-04: the site loads only Plus Jakarta Sans and Roboto; the old note said Inter)
- Loaded from Google Fonts: `https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Inter:wght@300;400;500;600;700&display=swap`
- `-webkit-font-smoothing: antialiased` always on body

#### Writing rules
- **No em dashes (—)** anywhere in generated copy. Use commas, colons, or periods instead.
- **Numbers:** Rounded percentages and multiples are fine ("about 60%", "about 8x", "more than doubled"). Never dollar amounts or exact counts (subscriptions, apps, developers).

### CSS and script reference (kept verbatim from the old CLAUDE.md)

#### Shared CSS tokens (defined once in style.css)

Row tokens are shared between the homepage list and all project page "More work" sections. Define them **once** in style.css — never redefine per page.

##### Type scale
- Lede (homepage): `28px`, `font-weight: 500`
- Logo name: `16px`
- Nav links: `14px`
- Section labels: `15px`, uppercase, `color: #555`
- Featured card title (`.feat-title`): `clamp(24px, 2.5vw, 40px)`, `font-weight: 700`
- Featured card subtitle (`.feat-sub`): `15px`
- Row title (`.row-title`): `20px`, `font-weight: 500`
- Row number (`.num`): `14px`
- Row year (`.row-year`): `14px`
- Tags (`.cat-tag`, `.feat-tag`): `15px`, padding `4px 10px`
- Minimum font size anywhere: `14px`

##### Featured cards grid
- `.feat-grid`: one column, `width: 80vw; margin: 0 auto;`
- `.feat-card`: full-width row with the subtitle below the title and an arrow on the right; `padding: 48px clamp(40px, 20vw, 240px)` so its content aligns with the site gutter
- Mobile: title and subtitle stack vertically

##### All work rows
- `.row`: `padding: 28px 0`
- `.row-wrap.open`: `max-height: 120px`
- `#more-list .row-wrap` (project pages, always open): `max-height: 120px`

```css
:root { --ac: #0a0a0a; --border: #d0d0d0; }

/* Row tokens */
.row-wrap { overflow: hidden; max-height: 0; transition: max-height 0.28s cubic-bezier(0.4,0,0.2,1); }
.row-wrap.open { max-height: 120px; }
.row-wrap.hidden { display: none; }
.row { display: flex; align-items: center; gap: 10px; padding: 28px 0; border-bottom: 0.5px solid #d0d0d0; cursor: pointer; transition: background 0.2s ease, padding 0.2s ease; }
.row-wrap:first-of-type .row { border-top: 0.5px solid #d0d0d0; }
.row:hover { background: #f7f7f7; padding-left: 8px; padding-right: 8px; }
.row:hover .rsub { max-height: 40px; opacity: 1; }
.row:hover .row-arr { opacity: 1; }
.num { font-size: 14px; font-weight: 500; color: #555; min-width: 22px; flex-shrink: 0; }
.rmain { flex: 1; min-width: 0; }
.row-title { font-size: 20px; font-weight: 500; color: #0a0a0a; }
.rsub { font-size: 14px; color: #555; max-height: 0; opacity: 0; overflow: hidden; transition: max-height 0.2s ease, opacity 0.2s ease; margin-top: 1px; white-space: nowrap; text-overflow: ellipsis; }
.row-year { font-size: 14px; color: #555; flex-shrink: 0; min-width: 36px; text-align: right; }
.row-arr { font-size: 14px; color: #555; opacity: 0; transition: opacity 0.2s ease; flex-shrink: 0; }
.cat-tag { font-size: 15px; color: #555; border: 0.5px solid #d0d0d0; border-radius: 3px; padding: 4px 10px; white-space: nowrap; flex-shrink: 0; }
.feat-tag { font-size: 15px; color: #555; border: 0.5px solid #d0d0d0; border-radius: 3px; padding: 4px 10px; white-space: nowrap; flex-shrink: 0; }
.section-label { font-size: 15px; color: #555; letter-spacing: 0.07em; text-transform: uppercase; margin-bottom: 16px; }
```

Note: on project pages `.row-wrap` starts at `max-height: 120px` (open by default). On the homepage it starts at `0` and opens via the accordion JS.

#### Header script (all pages)
Sticky, condenses on scroll past 40px. `overflow: hidden` must be on the **base** `.avail-dot-wrap` state (not only on `.scrolled`) to prevent content peeking during transition.

```js
(function() {
  var hdr = document.getElementById('site-header');
  if (!hdr) return;
  window.addEventListener('scroll', function() {
    hdr.classList.toggle('scrolled', window.scrollY > 40);
  });
})();
```

#### Project page CSS
```css
.proj-main { padding: 0 clamp(40px, 20%, 240px); }
.proj-content { padding: 56px 0 80px; }
.proj-title { font-size: 42px; font-weight: 700; color: #0a0a0a; letter-spacing: -0.03em; line-height: 1.1; margin-bottom: 16px; }
.proj-meta { display: flex; align-items: center; gap: 16px; margin-bottom: 40px; }
.proj-meta-item { font-size: 14px; color: #555; }
.proj-meta-sep { font-size: 14px; color: #ccc; }
.proj-intro { font-size: 17px; font-weight: 500; color: #0a0a0a; line-height: 1.6; letter-spacing: -0.01em; margin-bottom: 48px; padding-bottom: 48px; border-bottom: 0.5px solid #d0d0d0; }
.proj-body { font-size: 15px; color: #444; line-height: 1.75; }
.proj-body + .proj-body { margin-top: 16px; }
.proj-img { width: 100%; border-radius: 8px; margin: 32px 0; overflow: hidden; background: #f5f5f5; }
.proj-img img { width: 100%; height: auto; display: block; border-radius: 8px; }
```

#### Lightbox
Images in `.proj-content` are clickable and open a full-screen lightbox.

Key CSS values:
- `.lb-overlay`: `padding: 48px 16px 24px`
- `.lb-img`: `max-width: 100%; max-height: calc(100vh - 120px); width: auto; height: auto; object-fit: contain;`
- Mobile (≤600px): `.lb-handle { display: none; }`

Mobile interaction (in script.js):
- **Swipe**: `touchstart`/`touchend` on `.lb-overlay` — threshold 40px, swipe left = next, swipe right = prev
- **Tap zones**: when `window.innerWidth < 600`, overlay click uses left/right half of screen to navigate (left half = prev, right half = next) instead of closing
- Desktop: clicking the bare overlay (`.lb-overlay` itself as target) still closes

#### About page CSS classes
```css
.about-notion { max-width: 720px; padding: 56px 0 80px; }
.about-notion h2 { /* section labels: uppercase, #555 */ }
.about-notion > p:first-child { /* bio: 18px/500 */ }
.about-notion .notion-years { font-size: 14px; color: #555; }
.about-notion p:has(> strong:only-child) { /* company·role line: 16px/600/#0a0a0a */ }
.about-notion p:has(> em:only-child) { /* project list: 14px/#555 */ }
/* CV columns */
.about-notion .cv-row { display: grid; grid-template-columns: 100px 1fr; gap: 0 32px; margin-bottom: 32px; }
.about-notion .cv-col-year { padding-top: 3px; }
/* Contact links */
.about-contact-inline { font-size: 14px; font-weight: 500; color: #2b6cff; text-decoration: none; border: none; padding: 0; }
```

### Notion page IDs

| Page | ID |
|------|----|
| AI Credits Wallet | 31135a9ccf7a804caf72da07638205bc |
| App Installation View | 31135a9ccf7a80358e3cead5465c89f8 |
| AI Review Reporting (was Reviews Revamp / App Reviews Revamp) | 31135a9ccf7a80bdad92eff1f90e6ecf |
| Developer Sale | 17d35a9ccf7a80c69ceafb3f7973485a |
| App Collections | da073f156b004fbb87d927849587a28c |
| Internal App Review System | 71024356b51b4ce8b46c21fa3a442020 |
| Payouts Page | 0f54649479514c65bc990b4b594d0cb1 |
| Refund Flow | b103bffdedd247569c67b422c90cfcd3 |
| App Pricing Page | 17d35a9ccf7a8021b6ebcccd15c1d39d |
| Submit & Publish Widget | c4b2bd7033384f7792fb167115baac33 |
| App Coupons | ad5fdda62b7344068e537404e15ee8ad |
| Custom Element Settings | 9053adab5f3144159fc991711d4e82f7 |
| API Keys Page | af4b341536b44d5495d067982a1b358c |
| Development Site Creation | 84911e6052cd480c807e6591b58833a9 |
| About | 36e35a9ccf7a81f6953dcab2aebb27fc |
| Contact | 36e35a9ccf7a8188a447fd3e36ee88cd |
| Homepage (tagline) | 37135a9ccf7a81b2a7a7c0a2702d8c98 |

### Project slugs and categories

| Slug | Category | Year | Featured |
|------|----------|------|---------|
| ai-credits-wallet | developer | 2026 | yes |
| app-installation-view | developer | 2025 | yes |
| app-reviews-revamp (title now AI Review Reporting) | developer | 2024 | no |
| developer-sale | developer monetisation | 2024 | yes |
| app-collections | developer internal | 2024 | no |
| payouts-page | monetisation | 2023 | no |
| refund-flow | monetisation | 2023 | no |
| app-pricing-page | developer monetisation | 2023 | no |
| internal-app-review | internal | 2022 | yes |
| submit-publish-widget | developer | 2022 | no |
| custom-element-settings | cms | 2022 | no |
| api-keys-page | developer | 2022 | no |
| development-site-creation | developer | 2021 | no |
| app-coupons | monetisation | 2021 | no |

### Prompt files (in prompts/, reference only)
- `homepage-prompt.md` — homepage layout, featured cards, filter, row tokens
- `project-page-prompt.md` — project page layout, lightbox, more-work section
- `sitewide-components-prompt.md` — header + footer used on all pages
- `inner-pages-prompt.md` — About and Contact page layouts

## Project status

Status key: TODO, PROPOSED (lines shown, waiting for her word), DONE LOCAL (in Notion and regenerated, not committed), DEPLOYED.

### App Review Platform (slug internal-app-review-system, Notion 71024356b51b4ce8b46c21fa3a442020): DEPLOYED 2026-10-14 (latest push dfe52db; earlier b2b601b, 235f23a, c755bd1)
Renamed from "Internal Reviews System" (clashed with "Reviews Revamp"). Slug unchanged. Backups (private, outside the CMS): several BACKUP pages at the Notion workspace root, latest 2026-10-14 before the screens were removed.
- Subtitle: "Ground-up rebuild of Wix App Market’s internal review platform that shortened review cycles."
- Page order: TL;DR, The problem, Approach (Research | Design principles), Solution (Redesigning the platform + one image, product areas, screens), Delivery & challenges, Impact & next steps, Bottom line.
- Screens: 23 images. Removed on purpose at her request: "Existing comment" and "Publishing - loading state". Do not delete screens otherwise.
- Done and decided: captions rewritten (25, pattern above), principle 4 "Keep the account managers in control" (her wording), challenges and next steps from her sources, bold Jakarta sub-headings, bottom line as plain text.
- Open: (a) the diff finding appears in both the Delivery paragraph and a Challenges bullet, decide which to drop; (b) TL;DR title in Jakarta bold was previewed, not applied; (c) deck card titles bold Jakarta? not answered; (d) remove the two screens from the deck; (e) she mentioned "c2c" for the columns and never explained it.
- Pattern to reuse on the other pages: the standard structure above.

#### Animated hero (built 2026-11-14)
On desktop the App Review Platform hero is an animated rebuild of Cactus (the internal review tool) instead of the still image. Same setup as the Installations hero (see "Animated hero" under Installations): files in `review-hero/` at the repo root, wired in `generate.js` for this slug only, the Notion hero image kept as `proj-hero-still` for phones, reduced motion and script errors. Notion was not changed.
- **Figma:** file "Cactus Design" (key efwjlh7Czg4CAmT83bdkq3), page "Overview: Main Screens" (496:190175); Previous Activity 119:267371; Add to Report hover 119:244886; Apps row hover and more-actions 325:335949; Finish menu 3170:269789; team 43:255080.
- **Size:** same frame as the old still hero (1587:762), window inset 7% at the sides and 10.9% at the top, bottom cropped. The app is drawn at 1280 x 800 and scaled.
- **Loop (one app, Privy, every round):** Apps (cursor enters level with Privy) > Activity > Go to Review > Add a comment (General > Support, "Please add a support email to the app listing.") > Previous Activity: Add to Report on "General > Installation process" (prefilled modal, Save, green "Comment moved to Report tab." banner, row greyed with "Added to report") > back to Report > Finish > Save and close > Back to Apps (down the left margin so no other app row is hovered), resting on Privy. Save and close changes no status, so the loop matches its start with no hidden reset and no fade.
- **Her decisions:** happy flow only; no disabled Publish; no blockers in the report (a blocker in Previous Activity is fine); no publish in the loop (Save and close instead); stay on Privy, never another app; no hovers that do nothing; hover follows the cursor (rows, buttons, tabs, ⋯ in a white circle on app rows); modals fade in and out, publish steps would switch instantly; starts on the Apps page with no fade-in; Friends as the team (Rachel Green signed in and reviewing Privy, several reviewers in the log; Liza removed); Previous Activity per Figma with no dates.
- **Invented, flag if she wants them changed:** the support comment text, the three starting report comments (Page URL, Screenshots, Permissions), Previous Activity row order (Installation process moved to the second row so it sits inside the crop), the edit pencil on report rows (unused now). The Publish steps, internal note and published state are still built in `review-hero.js` but not used by the loop; the neutral wording there replaced Jira and Wix Answers.
- **Pitfalls:** only about the top 640px of the 800px app shows in the frame, so anything the loop uses must sit high. The cursor's straight moves matter on the Apps page: a curved path crosses other rows and lights them up.

### AI Credits Wallet (slug ai-credits-wallet, Notion 31135a9ccf7a804caf72da07638205bc): DONE LOCAL 2026-10-22 (restructured from her Intuit deck, not committed)
- Restructured to the standard: subtitle (her handoff draft), TL;DR (three sentences, no upgrade-rate claim), The problem, Approach (Research, Design principles as cards), Solution (numbered list, Where users see their credits, all screens), Delivery & challenges, Impact & next steps (lead plus rows), Bottom line. Text from her deck slides (problem, discovery, principles, users, environment, tiers, states, delivery) and her handoff draft (Challenges shortened to four). Old Process section removed; its points were folded into Solution and Delivery.
- BACKUP before the restructure: Notion workspace root, "BACKUP AI Credits Wallet 2026-10-22 (before restructure)" (https://app.notion.com/p/40135a9ccf7a81eab82ffaa2cb178ddd).
- All 11 images kept in their groups; every caption rewritten to `Label - text` with no em dashes. Added "Click any image to see it bigger."
- Left out on purpose: the deck's "5 credits" low-credits number, "Cursor" (the Implementation caption still says Claude Code & Superset: pick one), the collaborator wallet as a Solution item (it stays in Next steps).
- Open: Bottom line still says "no support tickets, no confusion" (she was unsure it is true); "Upgrade rate improved" row not confirmed; homepage card subtitle in PROJECT_META is older than the page subtitle; the screens group has no h2 of its own (they sit inside Solution now, so this is fixed).
- 2026-10-22 later: screens swapped for the more recent ones from her deck (uploaded to Notion): In context (Business Manager, Wixel mobile), One component two tiers (free, premium, premium with top-up), Embedded in a page (free, premium), Wallet states (low credits, error, loading). The 7 older screens they replace (Free and Subscription wallet BM, Free wallet Wixel, the four "all surfaces" composites) are only in the BACKUP pages now; Paywall modal, Out-of-credits notification, Implementation and Credit-flow mapping stay (the deck has no newer version). The interactive widget now sits next to the Solution section (generate.js, ai-credits-wallet block), not at the top. Notion is the source: structure, captions and images are all in the Notion page.
- 2026-10-22 evening, AI Credits: "One component, two tiers" and "Embedded in a page" screens removed (the interactive widget beside Solution shows the tiers), "Wallet states" renamed "Edge cases" with small cards, In context pair aligned with a grey box for the phone shot. The collaborator screen question ("Credit-flow mapping", not shipped) is OPEN: recommended removing it, waiting for her word. Top hero: she wants the Business Manager "Welcome back, Carol" dashboard with the profile menu open; the hero is now that image (she re-sent it and it was saved, uploaded to Notion 2026-10-22). Pasted chat images are only saved to disk sometimes: if one is missing, ask her to send it again.
- 2026-10-22 evening, new components (generate.js + style.css, Notion shapes in comments above each function): `buildProblemColumns` (The problem: statement and quotes left, "### ..." rows right; italic paragraph plus plain text on the same line = quote with attribution) used on AI Credits and Installations; `buildDeliveryColumns` (Delivery & challenges: two-column block, "### Process" and "### Challenges", bullets become bordered rows) used on all three pages. App Review's problem section is NOT converted yet (asked).
- 2026-10-22, Installations: restructured to the standard order (Delivery & challenges now after Solution, the Server image sits under it, the old Challenges section and the Delivery sub-section are gone). Duplicate screens removed: the small Default view and the second Column customization (the big Default view and the one with Full columns stay under "The page"). The hero is the framed crop again (re-uploaded from the site cache). Backup: BACKUP Installations Page 2026-10-22 at the Notion workspace root. Deck facts used: partners, handoffs, export rollout, quotes with attribution (no "21 apps" number).
- 2026-10-22, App Review: Delivery & challenges now the two-column rows from the deck (partners, weekly syncs, working in parallel, bug hunt; three challenges). The bug-hunt diff finding is gone from the page.
- 2026-10-22, ALL project pages: one 12-column grid with a 32px gutter for every column layout (image columns, cards, results, problem, delivery, TL;DR) so edges line up; splits are 6+6, 4+4+4, 3+3+3+3, problem 8+4, results 4+8. The TL;DR box reaches 40px past the text so its columns sit on the same lines. Check other project pages with columns before pushing (not checked yet).
- 2026-10-22 night, AI Credits: Edge cases (low credits, error, loading) and Paywall & notifications (paywall modal, out-of-credits notification) screens REMOVED at her request (they are in the Notion backups and in her deck); Behind the scenes is now two images side by side; the interactive widget has the caption "Use the top selectors to see more wallet states" (hard-coded in generate.js, ai-credits-wallet block). Solution list item 5 still lists the states in words. The collaborator screen question is still open (Credit-flow mapping is still on the page).
- 2026-10-22 night, App Review: The problem is in the deck layout (loop explanation kept on the left, six rows on the right: the deck's four plus "No shared history" and "No visibility into what changed between submissions").
- 2026-10-22 night, deck-style section headings (TRIAL on AI Credits only): a Notion h2 written `## Label | Title` renders as a small uppercase label above a large title (`.proj-h2`, generate.js at the end of projectPage). The side menu and anchors use the label only. AI Credits headings: The problem | Explaining a new AI credits model; Approach | Mapping the credits model with each team; Solution | One wallet skeleton, two tiers, three platforms; Delivery & challenges | Working with the team; Impact & next steps | What happened after launch (all from her deck slide titles). Other pages unchanged until she asks. The deck's "Discovery" label was kept as "Approach" (site standard).
- 2026-10-22 late: deck-style `Label | Title` headings now on all three pages (titles = her deck slide titles). Installations: Developers couldn't see who installed their apps / Most of the work was scoping the table / A default view developers can customize / Working with the team / Developers adopted the top requested page. App Review: Reviews couldn't keep up with submissions / Watching how reviewers work / Divided the tool to four product areas / Working with the team / From a stale tool to the new platform. BOTTOM LINE REMOVED from all three pages at her request (text kept in the Notion backups; the standard structure above no longer ends with Bottom line on these pages). Section spacing increased (h2 top margin 96px). Delivery & challenges is now 1/3 (Process) + 2/3 (Challenges) so it lines up with Results; The problem statement paragraphs are body style (Inter 16px #555), not large. AI Credits: "Where users see their credits" bullets now sit directly above the two In context images (the "In context" sub-heading is gone). The deck does the opposite on that slide: images in a grey panel on the left, the bullets on the right with "The principle in action: One wallet everywhere".
- 2026-10-22 late night: Results lead sentence is body style too. Installations: the Server screen now sits with Figma Make and Cursor under Design (three in a row). App Review: Publish flow shows three screens per row (second row has an empty third cell). Developer Sale is NO LONGER FEATURED on the homepage (FEAT_ORDER and PROJECT_META in generate.js), it stays in All work; the homepage shows three featured cards now (App Review Platform, AI Credits Wallet, Installations Page). Put it back by restoring both entries.
- 2026-10-22 end of day: Installations: the "Inline data-limit tooltip" screen moved from under Design principles into the Design images (four in a row with Figma Make, Cursor, Server); the identical copy in Edge & empty states was removed (Edge now has three in a row). PREVIEW CACHE LESSON: her Chrome kept showing an old copy of the local preview (plain `python3 -m http.server` sends no cache headers). Serve the preview with scratchpad/nocache_server.py (adds Cache-Control: no-store) on a fresh port, e.g. `python3 nocache_server.py 8792 <copy of dist>`, and give her the new port.
- 2026-10-22 end of day, App Review Approach now follows the deck's discovery slide: a two-column block "### Research process" (Walkthroughs, Shadowing, Audit, Analytics) and "### Pain points" (the deck's four), equal halves (`proj-dc proj-dc-even`, generate.js `buildRowColumns`), then "### Design principles" cards flat underneath. The older four pain points (confusing UI, hard to write a consistent review, weak information architecture, no integrated workflow) are replaced by the deck's wording; Solution item 7 still says "answering the confusing UI complaint from research". Installations and AI Credits Approach are NOT converted yet (asked).
- 2026-10-22 end of day, App Review Solution: the numbered "Redesigning the platform" list (Order, Continuity, Consistency, Faster, Scale, New status, Familiar) was REMOVED at her request ("the deck is better") and replaced by the deck's four product area cards (`### Product areas` list in Notion, items `**Title** text | bold fix line`, generate.js `buildAreaCards`, `.proj-areas`). The goal-first list rule in "How she wants copy written" no longer applies to App Review. Text of the old list is in the Notion backups. The "Review report" screen now sits right under the cards, then "Deciding on the product areas" (four screens) and the other screen groups as before.
- 2026-10-22 end of day, App Review: (1) the "Review report" screen under the product area cards was removed (the same kind of screen stays in Review workflow); (2) "Deciding on the product areas" and its four screens (All apps, App page, New review workspace, Account Managers team) REMOVED at her request, the cards replace them (the "Click any image to see it bigger" line moved to the Apps directory intro); (3) Design principles now match the deck: three rules (Make every step traceable, Highlight app changes, Still keep the account manager in control), deck wording, tags Accountability, Velocity, Control, bridge line "We decided on three rules." "Fit the existing workflow" is gone. The page now has 18 images (was 23). The removed screens remain in the Notion backups.
- 2026-10-22 end of day, App Review: Approach columns are now 2/3 (Research process) + 1/3 (Pain points) (`proj-dc-even` is 8+4). Two screenshots of the OLD tool (App Manager: app page with version history, and the diffs view) from the deck's "The review tool was too basic" slide were added under The problem, side by side, captions written by me from what the screens show ("Old tool, app page - ..." and "Old tool, diffs - ..."). The page has 20 images. The deck's sentence for that slide ("account managers could only approve or decline an app, the review happened in Google Docs and Sheets") is NOT on the page.
- 2026-10-22 end of day, App Review: the two old-tool screenshots now sit INSIDE the left column of The problem, under the two paragraphs, side by side (CSS `.proj-prob > .col:first-child` is a 2-column grid; any images placed in that column show side by side). Still 20 images.
- 2026-10-22 end of day: the two old-tool screenshots in App Review's The problem share one square box (`aspect-ratio: 1 / 1`, `object-fit: contain`, top aligned) so their captions line up; the grey placeholder block under the second one is gone.
- 2026-10-22 end of day: old-tool captions on App Review corrected, the old tool had NO comments feature (so never say it did): "Old tool, app page - team members and a version history" and "Old tool, diffs - comparing two versions". Do not describe the old tool as having comments anywhere on the page.
- 2026-10-22 night, Installations restructured like the deck (she said "I like this structure better"): Approach = deck discovery slide (statement + five rows on the left, "Examples of workarounds" with two screenshots on the right; the 2nd screenshot is CROPPED to remove a faint customer name and "Hey Ivona" line; both come from her deck and are already blurred). Solution = deck design slides with new sub-heading style `### Label | Title` (`proj-h3`) and screen-plus-text layouts: `proj-shot` (image 2/3 + bullets and "The principle in action" 1/3: Exploration, Default view, Missing data) and `proj-shot2` (two screens with bullets under each: Columns and filters), generate.js `markShotLayouts`. The old page images the deck versions replace were REMOVED: Default view (big), Column customization, Filtered view, Inline data-limit tooltip; kept: Figma Make, Cursor, Server (Behind the scenes row) and Full columns, Private apps, Empty state, Empty columns (Edge & empty states row). 15 images on the page. The old "Design" bullet list and the old Research paragraph are gone. MISTAKE TO AVOID: a replace_content call with placeholder image refs wiped the Notion page once (restored the same session from the last full text and re-uploaded images from dist/images). Never send a partial page to replace_content.
- 2026-10-22 night, Installations order changed at her request: the Exploration section (Figma Make mock) now sits at the end of Approach (after Design principles); Solution (title "A default view developers can customize") starts with Default view, then Columns and filters, then Missing data, Behind the scenes, Edge & empty states. 15 images still.
- 2026-10-22 night, all project pages: screens in the same row share one 3:2 box (object-fit contain on grey #f5f5f5) so captions line up even when the screens have different shapes (CSS `.col-layout:not(.proj-shot):not(.proj-shot2):not(.proj-prob) .col > figure img`); stacked screens have a 32px gap; Delivery & challenges is now 1/2 + 1/2 on ALL three pages (was 1/3 + 2/3; Approach on App Review stays 2/3 + 1/3, Results 1/3 + 2/3).
- 2026-10-22 night, Installations: the "Examples of workarounds" and "Default view" headings are now image captions; EVERY image on the page has a caption (workarounds, prototype, default view, columns panel, filters panel, missing data tooltip, plus the existing ones); all "The principle in action" notes were removed. App Review: the submission flowchart under The problem was replaced with a clean version (frame and "Section 1" label cropped off the deck's original; her own pasted version was not saved to disk, so this is my crop). App Review has 21 figures.
- Old notes below are kept for history.
- Opening is third person, run-on with a stray colon.
- Process lists tasks, not decisions (why two tiers, why collaborator wallet scoped out). Try the goal-first decision list.
- Impact and Bottom line repeat the same "silence" idea.
- Proposed opening: "Wix was rolling out AI features that consumed credits, and users had no clear way to see what they had or what happened when it ran out. I designed the credits wallet: one component for free and premium users, shipped across Business Manager, Wixel, and AI vertical pages."
- Add: "Shipped bug and design fixes directly in code with Claude Code and Superset."
- Pick one of "three products", "three surfaces", "three platforms" and use it everywhere.
- Add a TL;DR. Search Drive for an interview deck first.
- Caution: this page has a custom layout (credits widget iframe), so check it after the TL;DR is added.

#### Animated hero (built 2026-11-14)
On desktop the AI Credits hero is a tilted showcase grid of the wallet (after two Dribbble references she sent: cards in rotated columns bleeding off the edges, light backdrop). Same setup as the other two heroes: files in `credits-hero/` at the repo root, wired in `generate.js` for this slug only, the Notion hero image kept as `proj-hero-still` for phones, reduced motion and script errors. Notion was not changed. The credits widget iframe further down the page is untouched.
- **Figma:** "AI Credits Flows" (key O5vXcqzBzVnhCMM1bPheeG, page "Wallet component" 1145:104700) for the normal states; "AI Credits Components" (key KGyJZziRfMEv9dYe4M3So3, page Components 0:1) for Error (1:2714, 1:2785), No permission (39:974, 39:1035) and the Warnings texts (0:2161). The "Can't load" frames on the Flows page show normal balances, not the error.
- **Grid:** six columns rotated -14°, two per product: Wixel desktop (left), Business Manager (middle, her call), Wixel mobile (right). Each column holds its cards three times, is centred on the frame and drifts by exactly one set across the middle copy, so there is never blank space. Columns hug their cards: 32px gaps everywhere. Alternate columns drift up and down; each has its own slow speed (18, 14, 21, 16, 22, 15 wallet px per second, her preference over one shared speed). The drift pauses off screen.
- **States:** Free 30 and 20 of 30 daily; Paid 2,000 monthly; Paid plus 500 top-up; Almost out (5 left, "almost out" means 5 per her); Out of credits free and paid; Loading error (with Refresh); No permission (line break before "this site"). Error and no permission exist in Figma for Business Manager and Wixel desktop only, so Wixel mobile columns use the out-of-credits states.
- **Products:** Business Manager is the popover with Carol's profile, Account settings and purple pill buttons; Wixel desktop is a 12px-radius card with blue (#2f5dff) 6px-radius buttons and semibold titles; Wixel mobile is the bottom sheet with a grab handle.
- **Tried and dropped:** one wallet morphing through states (smart-animate style), then a filmstrip that duplicated the card at each change. She preferred the grid.
- **Pitfalls:** the site's `.proj-content p` and `img` rules leak into the cards, so the wallet uses divs and resets images. The browser pane in the desktop app does not run CSS animations while hidden: check drift coverage by pausing the animations at several points with `document.getAnimations()`, not by waiting.

### Installations (slug app-installation-page-for-developers, Notion 31135a9ccf7a80358e3cead5465c89f8): DEPLOYED 2026-10-13 (commits d9efad1 and 468739a)
Restructured to the standard. Current structure, in order:
- Subtitle: "Designed and shipped installation analytics that gave developers site-level visibility into how their apps were used" (her original line, verb added, "actually" dropped; she rejected every invented alternative).
- TL;DR card, three sentences: the page developers needed and the support emails; mapped the gap with the PM, worked through permission levels and PII limits with engineering, shipped part of it in code; developers who found it used it, feedback positive.
- The problem. Approach (Research, Design principles: Explain don't hide, Start from what developers asked for, Legal sets the boundaries, Let developers shape the view). Challenges (4 bullets from the page, plus the Server image). Solution (Design, Delivery, The page, Edge and empty states, all 13 screens). Results & Impact (with the two developer quotes as a list). Next steps (from the old roadmap lines). Bottom line (her own sentences about the complaint, deciding fields and the default view, and shipping features with AI tools).
- Removed on purpose: "co-built end-to-end", "two user types", the Working within constraints section, the old roadmap paragraph in Impact.
- Screens: Default view and Column customization sit in the first row under Design, and appear again in Screens as uploaded copies. Figma Make and Cursor are the second row. Server sits under Challenges. Nothing was deleted.
- Sources for the Installations story (read 2026-10-18, text only, Google Drive folder "Wix/Projects/Site list - app installation"): Account Level MGMT - 2024.pptx.pdf (152 pages: the bigger account-level plan, user voice, Shopify, Apple and Google Play research), Sites List.pptx.pdf (45 pages: problem, user voice, Shopify research, custom dashboards, early User List mock), Site List Product Spec.docx.pdf (phase one fields, actions, API ideas), Site List - Filter, Sorting & Search.xlsx - Sheet1.pdf (columns by phase, mostly blank). Extracted images are in the session scratchpad only.
- Used on the page (vague, no numbers or names): developers could not tell which customer was contacting them and kept their own installation records; the three documented uses (growth, support by instance ID, audience); next steps now also name tags and notes for developers and revenue per user; the Contacts connection challenge.
- Do NOT use: install or app counts, named developers or companies, Hebrew quotes, internal tickets and tools, the $ example, anything marked with a question mark in the spec (Updated date, Send email through inbox).
- Decided 2026-10-18: no "bigger effort / account level management" context sentence on the page (she said no).
- Dashboard images in Sites List.pptx.pdf (competitor and custom dashboards, Shopify partners stores list, a third-party admin table, a support chat panel, the early Wix User List mock): they show real customer names, emails and shop URLs and company brands. Not for the public site unless cropped or redrawn.
- Open: nothing else. Homepage card subtitle matches the Notion subtitle.

#### Animated hero (built 2026-11-14)
On desktop the Installations hero is an animated rebuild of the App Installations page instead of the still image. Built from her Figma file "App installations page for developers" (key pOPwB8aFxZHg7NvbvLKd9R, page "PH1 flows" 932:38387; export modal 1124:131789; filter bar 92:65983).
- **Files:** `installs-hero/` at the repo root (`installs-hero.js` builds the page and runs the loop, `installs-hero.css`, star icons and the avatar). `generate.js` copies the folder to `dist/installs-hero/` and, for this slug only, puts the mount `<div class="ih proj-hero" data-installs-hero>` plus its css and script before the Notion hero figure, which gets the class `proj-hero-still`.
- **Fallback:** the Notion hero image stays in the page. It shows on phones (768px and below), when the visitor has reduced motion on, or if the script fails. The animation is only built on desktop. Notion was not changed.
- **Size:** same frame as the still hero (2000:820), window inset 5.75% at the sides and 12.56% at the top, bottom cropped. The app is drawn at its Figma size (1405 x 880) and scaled.
- **Loop (about 50s):** hover the General Electric row (actions appear) > copy email (tooltip, "Email copied." toast) > search "Lou" (results update once the word is typed) > Customize columns: tick Location, drag it next to Site URL > Filter: App plan > Silver (Filtered by bar, chip, Clear All) > Download CSV (export modal, Filtered, Save, toast) > Clear All > untick Location. It ends on the default view so the restart has no jump. It pauses when off screen.
- **Her decisions:** no caption chips or step dots; table changes swap instantly with no animation, like the real Wix Patterns table (she shared the Patterns table story); no blue highlight on added columns; the review action is a plain blue icon, no circle; Wix Madefor fonts inside the mockup only (the site still loads only Jakarta and Roboto); plain light backdrop, no side glows; window corners 6px; the loop ends with the user clearing the filter and removing the column they added; the avatar is cropped from the old hero image.
- **Invented, flag if she wants them changed:** toast "CSV file downloaded.", the search word "Lou", three extra rows (Northwind Studio, Bloom & Co, Atlas Fitness, example.com emails), Location values.
- **Pitfalls:** site rules for `.proj-content img` and `.proj-content p` leak into the mockup (borders around the stars, grey sidebar text); `installs-hero.css` overrides them. The hidden side panels must have no shadow or it bleeds into the window. The generator puts a script tag between the mount and the still figure, so the hide rule uses `~`, not `+`. The browser pane in the desktop app stops drawing frames when hidden, so judge motion in her own Chrome.

### Shared: project page entrance (2026-11-14)
Every project page now fades in over 0.45s (`.proj-main`, opacity only so sticky and fixed parts keep working; off with reduced motion). In `style.css`, so it applies to all project pages.

### Shared: homepage hover covers (2026-11-14)
The three featured rows on the homepage (Installations, App Review, AI Credits) show their original framed cover image at rest. On hover (desktop only) the image fades out and a frameless tilted grid of the project's screens fades in at 60% opacity and drifts; it stops when the mouse leaves.
- **Files:** `hp-covers/` (script, CSS, card images cut from the Figma screens). AI Credits reuses `credits-hero.js` in cover mode (`data-mode="cover"`). Wired in `generate.js` (`HP_COVER_MOUNTS`, `coverHtml`), which also copies the folder to dist.
- **Layout:** the grid fills the row's full height and the width between the text and "View →", never covering View. All three rows share the same box, starting after the longest text, so the grids line up. Cards follow the row height, so a wider window shows more cards, not bigger ones.
- **Cards:** every card has one width; the tables (Installations table, App Review Report and Previous Activity) span three card widths in the middle column.
- **Hover title colours:** featured rows take their first category's colours (Installations blue, App Review purple), not the shared CMS orange (`style.css`).
- **Fallback:** phones, reduced motion and script errors keep only the image.
- Also fixed: the homepage hero drum's hidden measuring word pushed the page wider than the window (sideways scrollbar); it is now pinned left.

### Developer Sale (slug developer-sale, Notion 17d35a9ccf7a80c69ceafb3f7973485a): PUSHED 2026-11-04 (commit 85aad2a, deploy queued when pushed)
Restructured to the deck-style order, built from Notion like the three featured pages. No deck exists for this project, so the section titles are plain descriptions I wrote (confirm). BACKUPS at the Notion workspace root: "BACKUP Developer Sale 2026-11-04 (before restructure)" and "... (before go-live)"; the uncropped lifecycle map and the three single-flow crops are only in the backups.
- Page, in order: subtitle ("A sales framework that made market-wide promotions possible for the Wix App Market and gave developers their own"), TL;DR (three sentences, first says Wix had no way to "easily" run market-wide sales), The problem (statement 2/3 + "What was missing" bullets 1/3, plain bullets), Approach (ONE paragraph with the three offer types, then a row of three screens: offer-type comparison, lifecycle overview, status comparison), Solution (title, text and design decisions in the left half, Sales tab screen in the right half; then "Creating, joining and managing sales" with three screens; then "How a sale shows to buyers": the App Market category page with discount badges, Wix Sale package picker and billing cycle, dev sale package picker and billing cycle), Delivery & challenges (Process: partners product and developers, content; Challenges: three offer types, coexisting offers, one system), Impact & next steps (lead plus rows, then the "Merging coupons and sales" wireframe under the Next steps row).
- 2026-11-04 later: the four package picker and billing cycle screens (Wix Sale pair, then dev sale pair) are ONE row of four columns (ratio 25 each in Notion, `col-4` in the build), published with a manual deploy (`gh workflow run deploy.yml`, the workflow has `workflow_dispatch`) because there was no code change to push. Backup before it: "BACKUP Developer Sale 2026-11-04 (before 4-column row)".
- Her decisions: plain bullets (no divider rows) in Problem, Approach and Delivery; Approach is one paragraph; the lifecycle map was cut to the overview only; the merge wireframe belongs to Next steps; no blur on third-party app names; the Wix Sale badge was designed by another designer (said once, on the Wix Sale package picker caption); "Wix sales and developer sales have run ever since" is in the Impact lead.
- Privacy: the package picker screens had "Countdown Timer by POWR" painted over with the background colour. The App Market screenshot was cropped to the page area (browser tabs and bookmarks removed); the app names and the test account name "Avigail Mr Bin" in its header are still visible.
- Generator (generate.js, developer-sale branch next to the `proj-split` marking): `proj-split` (8+4) on The problem and Approach column blocks; the first col-2 block with a screen then an h2 gets `proj-shot` and the h2 sits inside the text column (write the `## Solution | ...` heading inside the second column in Notion); `buildResults` is used, and the screen after the Next steps paragraph is moved inside the rows column (`.pr-shot`); `buildDeliveryColumns(html, true, false, true)` keeps native bullets; h3 titles "Design decisions", "Creating, joining and managing sales", "How a sale shows to buyers" are title-only (`subsectionTitles`). Scoped CSS is at the end of style.css under `[data-project="developer-sale"]`.
- Site-wide change pushed with it (script.js and style.css): the contents rail rides up (`--toc-lift`) when the footer reaches it, so it no longer overlaps the footer. Tested on Developer Sale only.
- Lesson: `replace_content` with image refs reused from the page scrambled the block order once (first attempt); a second full send with `allow_async: false` fixed it, then check the fetched order. Chat images are only sometimes saved to disk: if one is missing, ask her to send the file again.
- Open: the CV says "sole designer", the page now says "I worked with the product team and developers" (no "led the end-to-end UX" line); TL;DR third sentence and the "Developer sales" row still say "kept growing after launch" while she said sales continue "ever since"; Design principles has no source; Delivery & challenges is thin (she gave only product and developers); billing cycle tooltip ("Save extra ... on yearly plans") exists in the PDF page 118 but not on the page; the PDF is "App market dev center and package picker sale ux ui & research.pdf" (347 pages, Google Drive Wix/Projects/Sales): pages 114 to 116 and 118 to 120 are the package picker and cycle states, page 309 is a 2022 grey wireframe of the App Market homepage (not used).

### AI Review Reporting (slug app-reviews-revamp, Notion 31135a9ccf7a80bdad92eff1f90e6ecf, was "Reviews Revamp"): LIVE 2026-11-05 (commit eddde06, deploy green, public page https://www.avigailba.com/projects/app-reviews-revamp.html checked; the homepage list shows the new name)
Rebuilt from a thin page into the page system; no deck exists (the old Drive hits were code and JSON). Source: her answers in chat, her Figma file "Reviews Page - Developers Apps" (key nGODMGLCz7FsHcfNA8RidF, about 40 pages) and screenshots she pasted. BACKUP: "BACKUP Reviews Revamp 2026-11-05 (before AI Review Reporting)" at the Notion workspace root (has the dashboard, per-app menu and All reviews screens, and the old Bottom line).
- Story (her reframe): the project is about REPORTING. Developers had no way to flag spam or inappropriate reviews (they emailed the account managers, who removed them manually); we wanted AI to go over reviews and say whether one is spam or advertising; she used the opportunity for a small redesign; the key insight was the review as a modal that can show up anywhere (Wix App Market, maybe others). Aggregation across a developer's apps was a parallel direction, kept to one line in The problem ("not covered here"). Not shipped because no developers were available (before AI tools, she could not build it). The account managers decide whether a flagged review stays.
- Page, in order: subtitle "A review flagging flow with AI spam detection" (changed 2026-11-06 in Notion; local, deploy pending her word), TL;DR, The problem (half text with title inside + two old screens side by side, level with the first paragraph), Approach (decision matrix 2/3 + title and text in the right third), Solution (Report flow screen 2/3 + title, text and Design decisions in the third), "The new review modal" (3 screens: Reply state, View-only state, Missing reason), Delivery (one line + Challenges), Impact & next steps. 8 screens plus hero.
- Cut at her request (still in the backup and her Figma): reviews dashboard, per-app menu, All reviews tab (aggregation), Filters panel and Filters applied, both empty states, General error, Report approved, Report declined.
- Generator: its own `app-reviews-revamp` branch in `projectPage` (plain bullets, no builders; Problem block rebuilt into `proj-half proj-quarters`; Approach and Solution marked `proj-shot` when the screen is the first column and the h2 sits in the second). PROJECT_META title is "AI Review Reporting", categories are Developer only (the CMS tag was removed 2026-11-06, pushed 2026-11-18), and the Notion title was renamed to match. Scoped CSS is the last block of style.css under `[data-project="app-reviews-revamp"]`. Only this page is affected.
- Going live: she said "ok push" after I listed what a push makes live (the new page and name, a rebuild of every page from Notion, generate.js and style.css with page-scoped rules, the notes). `dist/` is not committed (the deploy rebuilds it), so a page push is only generate.js, style.css and the notes. The first curl to avigailba.com answers 308 (redirect to www): follow redirects when checking the live page.
- Open: she was unsure about the Impact sentence and the TL;DR result wording at the start (now: not shipped because we were missing developers, but it set the direction for how reviews and AI detection could work); the subtitle and all section titles are mine and she accepted them one by one; the Figma mock names (Kendall Roy, JamesJones, Jessica Lang) are left visible on purpose, she said Figma names are fine; whether to show this project at all (she doubted it, then chose reporting as the spine because it is AI related).

### Learned on AI Review Reporting (2026-11-05): where these notes were unclear or wrong
- **The skeleton put section titles above the block.** Her rule: in any column layout the `## Label | Title` goes INSIDE the text column, and the screen aligns to the label (Solution), not to the paragraph. Fixed in the Hard rules and the skeleton note below.
- **Default builders turn bullets into divider rows** for any slug that is not opted in. A page with its own shapes needs its own `projectPage` branch that skips `buildResults`, `buildDeliveryColumns` and `buildProblemColumns` (as developer-sale does), otherwise Problem and Approach bullets become `dc-rows`.
- **`replace_content` keeps the OLD caption of a reused image block**, ignores the caption you send, and once moved two lines to the top of the page. Send the full page a second time with the refs exactly as fetched (uploaded images come back as new `notion-file-block://` refs, use those on the resend) and check the fetched text before generating.
- **The recipe says "fetch her sources from Drive".** The Drive search matches code, JSON and old generated HTML for generic words ("reviews"). Search by exact deck title and exclude `application/json` and `.map`. For a project with no deck, her chat answers are the source: ask short questions and write what she says.
- **Her messages arrive cut off** ("Does that", "the title!", "Like the previous design of the"). The next message often completes it. Restate what you think she meant in one line and ask once; do not build on a guess for long. Pasted screenshots are saved as `/private/tmp/claude-501/<project path>/<session>/images/N.ext` (not in the scratchpad), a new N each time.
- **"Never delete screens" has an exception:** she cut 10 screens here by saying so. Say which ones went and that they stay in the backup.
- **Words she dislikes repeating**: "report" (24 uses came down to 7), "Building the logic around reporting", "mostly independent" in both title and line. Run a word-count pass on the page's key verbs before showing it. She also rejects invented causality ("adding reporting meant redesigning it": it was her choice) and "nobody had asked for": ask what the reason actually was.
- **Preview tip:** the browser pane does not reload when only the hash changes; add `?v=N`. Lazy images do not load when the pane is hidden: set `loading='eager'` in a script before measuring.
- **Shared-looking CSS is not shared**: `.proj-shot` text-column headings render as the small uppercase label unless the slug has scoped rules (the "Design decisions glitch"). Copy the three developer-sale heading rules for every slug that uses `proj-shot` with an h2 or h3 in the text column.
- **She asks for mobile**: check 375px and one-word last lines before saying a page is ready (a heading lost its last word once). A script that counts words on the last line works at both widths.
- **Optional line:** "Click any image to see it bigger." is optional now; she removed it here.

### App Collections Manager (slug app-collections-internal-manager, Notion da073f156b004fbb87d927849587a28c): LIVE 2026-11-09 (commits 130d1fb and f14e4de, deploy green, public page https://www.avigailba.com/projects/app-collections-internal-manager.html checked; the homepage top bar change 4856014 went out after it)
BACKUP: "BACKUP Collections Manager 2026-11-09" at the Notion workspace root. Sources: her chat (first project where development and product worked in parallel; the developers built a different UI and she had them change it), the product deck "MNM.pdf" (169 pages, product manager, June 2022: problem, why now, current flow takeaways, phase 1 scope) and "Mnm UX summary.pdf" (pages 8 to 10 are about the Submit & Publish widget, not this project), Figma "MnM Design" (same screens as the Notion page; about 40 pages). The linked "MnM-flowchart" Figma file is not accessible; the Notion "Project scope map" image is that flow chart, so it is used as the Approach visual.
- Page: subtitle and hero unchanged, TL;DR, The problem (half text + two old screens), Approach (flow chart + information architecture 2/3, title and text in the third), Solution (list 2/3 + Design decisions), "Creating a collection" (3 screens), "Managing a collection" (4 + 2 screens), Delivery (one line + Challenges), Impact & next steps (lead, then Next steps text + the Statistics concept screen). All 16 images kept; old Bottom line removed.
- Generator: shares the `app-reviews-revamp` branch (`projectPage`), subsection titles added for the slug, and the scoped CSS block at the end of style.css now uses `:is([data-project="app-reviews-revamp"], [data-project="app-collections-internal-manager"])`.
- Round 2 (her review, same day): Approach screens side by side in the 2/3 column (`proj-pair`), Impact as title and text in the left half with the screen in the right half level with the section label (`proj-impact`), Apps tab and Collection details at 50 each with the four smaller screens at 25 each, figcaptions use `text-wrap: pretty` on this page, Solution title shortened, TL;DR result sentence lengthened. SHARED CHANGE: in script.js a desktop click on the dark area around the image (stage or content wrapper) now closes the lightbox on every project page.
- Round 3 (same day): on THIS page she wants the screens level with the first paragraph, not the section label (Problem 2 screens + 1/3 text, Approach, Solution, Impact; class `proj-para`, the title sits above the text and the grid puts the screens on row 2). This reverses what she asked for on AI Review Reporting (screen level with the label): ask which one she wants on the next page. Generation mode caption says the choice is set once; the Challenges bullet says development combined the app list and collection details in one manage area and she wanted them separate; Next steps has no heading, just a paragraph. Mobile menu and footer arrows now carry U+FE0E so iOS shows a plain arrow instead of a blue emoji (checked in the DOM only, not on a phone).
- Round 4: the project is named App Collections Manager everywhere (Notion title, PROJECT_META and page; her words: "a manager for apps collections"). Design decisions gained "Separate pages" (apps list and collection settings apart, not all in one). SHARED CSS: the fixed prev/next project labels now start at the logo's left edge and end at the Email me button's right edge (48px, the same side padding as the top bar since the hero commits), on every project page; the contents rail uses the same 48px left padding (checked at 1440px after merging the hero work).
- Open: the section titles are mine and unconfirmed; the Statistics concept is described only from its old caption; the original subtitle ("replaced manual workflows") is kept; deck numbers (counts of collections and categories) were left out on purpose.
- Learned: `update_content` that moves an image row keeps the OLD captions and leaves an empty `<columns>` behind, so remove the empty block and rewrite the captions with a second `update_content`. Em dashes in old captions have to be replaced. A title in the 1/3 column can leave one word on its own line: shorten it.

### Homepage top bar (2026-11-09)
- On scroll the homepage top bar is a solid white bar (`body:has(.home-band) #site-header { background: #fff }`, desktop). About keeps the white-to-transparent fade; project pages already had a white bar. Mobile (375px) was already solid white and sticky: no change needed, checked. Not pushed yet when written.

### Learned on App Collections Manager (2026-11-09): where these notes were unclear or wrong
- **Her decks live in Google Drive for desktop**, e.g. `/Users/avigailb/Library/CloudStorage/GoogleDrive-avigailba@gmail.com/My Drive/01 Avigail/Wix/Projects/<project>/`. She attaches them with `@path`. The Read tool cannot render PDFs here (no poppler): use `swift tools/render.swift file.pdf outdir [from to]` for pictures, and a small PDFKit script for the text and the link annotations (the links reveal the Figma and Slides sources). Deck pages from another project can be mixed in (pages 8 to 10 of the UX summary were Submit & Publish).
- **A linked Figma file can be closed to the Figma tool** ("no edit access"). Check the Notion page first: the flow chart was already there as a screenshot. Say so instead of asking her for it again.
- **`update_content` is unreliable around images.** A match that spans several image blocks silently fails (warning only), and a partial move keeps the OLD captions and leaves an empty `<columns>` behind. Text-only edits and single captions are fine. For any restructure send `replace_content` with the full page, refs copied exactly from the last fetch (captions already final), then fetch once to check.
- **Alignment of the screens differs per page and she changes her mind.** AI Review Reporting: screen level with the section label. App Collections Manager: screen level with the first paragraph (class `proj-para`, title above the text, screens on grid row 2). Ask on the next page, do not assume the last one.
- **Reusing a layout for a second slug**: put the slug in the `:is([data-project=...], ...)` list of the scoped CSS block and in the `projectPage` branch list. A rule written for `.col:last-child > h3` stops matching once the text sits inside a wrapper (`.proj-body`): restate the heading and paragraph rules with higher specificity than the generic `.proj-shot` ones (the "style glitch": small caps label with a divider on "What was missing" and "Design decisions").
- **Titles in a 1/3 column leave one word alone**: join the last two words with `&nbsp;` in generate.js (as done for "manage collections"); shortening the title also works.
- **The name lives in two places**: the Notion title and `PROJECT_META`. They had drifted ("Collections Manager" vs "App Collections Manager"). Change both together.
- **Git: the remote moved while I worked** (her hero, 48px top bar and CV commits). A plain push is rejected; use `git pull --rebase --autostash origin main`, resolve the conflicts by keeping both sides, rebuild, re-measure, then push. Never force. The top bar padding is now 48px: anything that must line up with the top bar (contents rail, prev/next labels) uses 48px too.
- **Another session can leave uncommitted edits in the same checkout** (payouts-page work appeared in generate.js and style.css). Commit with explicit `git add <my files>` and leave theirs.
- **The browser pane shows an 800x600 window onto the emulated width**, so screenshots at 1440px are cropped. Measure with a script instead (element positions, last-line word counts, computed styles) and tell her what was only measured.
- **Her messages arrive in bursts while I work.** Read all of them before applying; several were one idea in pieces (name, nav alignment, nav buttons).
- **Do not invent**: "App Market team still able to help" slipped into my first draft and had to go. Every sentence needs a source in her chat, the deck, the Figma or the old Notion text.

### Payouts Page (slug payouts-page, Notion 0f54649479514c65bc990b4b594d0cb1): REBUILT 2026-11-09, PUSHED 2026-11-09 (generator and CSS pushed in a second commit; the notes commit alone went out first without the layout code: always commit generate.js and style.css with the page)
BACKUP: "BACKUP Payouts Page 2026-11-09 (before restructure)" at the Notion workspace root. Sources: her chat (no payouts page before: developers got a monthly email, asked account managers, or used their own CMS), the PDF "Payout Stats.pdf" (Drive Wix/Projects, 15 pages: product spec, wireframe, account manager feedback session 3/6/20, market research on Apollo, Shopify Partners, Wix Affiliate dashboards), Figma "Payouts" (rxJ6gOjB1G2f7I8M8SR904, not read in detail; pages Main, Transactions, Empty states, Download data, Refund flow).
- The early wireframe (PDF page 3, used as the Approach screen) was made by the PRODUCT team, not her: caption and text say so. Never present it as hers.
- Page: TL;DR, The problem (flat text + What was missing bullets), Approach (wireframe 2/3 + title, text, account manager requests in the third), Solution (dashboard 2/3 + Design decisions), Transactions and exports (3 screens), Handling different states (4 screens), Delivery (one line, no Challenges: none given), Impact (lead + three rows, no Next steps: none given). Old Bottom line removed. All 8 old screens kept.
- Generator: shares the `app-reviews-revamp` branch in `projectPage` (slug added to the list), subsection titles, nbsp on two titles and on "account managers." for orphans, scoped CSS selector extended with the slug. Only this page is affected.
- Left out on purpose: the spec's tooltips, default time frame and the dollar and 10K benchmark (numbers, and not confirmed as shipped).
- Round 2 (her review, same day): wireframe cropped to the content (top bar and dark sidebar removed, rendered at 2x from the PDF); Approach is 50/50 (class `proj-shot-half`, scoped CSS); Solution says the view is divided into two tabs; the duplicate "Download data" screen was removed (same image as Export modal, stays in the backup), so Transactions and exports has two screens; "Handling different states" renamed "Empty states"; sub-sections have 40px above (was 64px); Delivery has a Challenges bullet (the export was very difficult: ask what made it hard); the Wix Design System graph component is in the TL;DR and the Impact row (she made the component); Impact row links to the Refund Flow page.
- Open: section titles are mine and unconfirmed; date set to 2020 in PROJECT_META on 2026-11-09 (she said "probably 2020", pushed 2026-11-18); Challenges and Next steps have no source; whether the account manager requests all shipped; the Figma file has newer screens that were not compared.

### Refund Flow (slug refund-flow, Notion b103bffdedd247569c67b422c90cfcd3): REBUILT 2026-11-09, LOCAL ONLY (not committed, not pushed)
BACKUP: "BACKUP Refund Flow 2026-11-09 (before restructure)" at the Notion workspace root. Sources: the old Notion text, her Payouts notes, Figma "Payouts" (rxJ6gOjB1G2f7I8M8SR904), page "Refund flow" (0:9632) and "Refund errors" (952:137058), read with get_metadata and get_screenshot.
- Page: TL;DR, The problem (flat text), Approach (text + What had to be decided bullets), Solution (refund form screen 2/3 + Design decisions), The flow step by step (6 screens, 3-up twice: the 5 old screens kept + new Review the request), Edge cases (Missing details, Server error), Delivery (one line + Challenges from her old Bottom line), Impact (lead + 3 rows). Old Bottom line removed; its ideas live in Challenges.
- New screens are cropped to the modal; the site name in the review screen is painted over (the Site value is blank). Copy has no numbers: the "3 business days" and "24 hours" in the notice are only inside the screenshot.
- Generator: slug added to the `app-reviews-revamp` branch list, subsection titles, `.proj-h3` 40px, scoped CSS `:is(...)` lists extended. Only this page is affected.
- Notion pitfall: replace_content moved the `## Delivery` heading to the top of the page and kept the OLD captions (with em dashes) on image blocks it recognised; fixed with update_content. Always fetch after replace_content.
- Open: section titles are mine and unconfirmed; the Figma modal screens are newer than the old Confirm screen (both kept); the problem text is thin (no source says how refunds were handled before); Figma has more screens not used (cancel variant, loader, empty and zero amount errors, success banner); date (Notion 2021, PROJECT_META 2023).

### Remaining projects (batch 2): TODO, same audit
Refund Flow is done (see above).
Refund Flow, Pricing Page Projects, Submit & Publish Widget, API Keys page, Coupons Page. Also check Development Site Creation and Custom Element Settings.

## Decisions log
- 2026-11-01: Before publishing, moved App Review's problem list directly below its paragraphs in the left half, with both old-tool images alongside. Product-area cards now use four columns above 1100px, two on smaller desktops/tablets, one on mobile.
- 2026-11-01: Heading audit: main sections on the three converted projects use labels and titles; nine older project pages still have the legacy structure. AI Credits "Where users see their credits" and "Behind the scenes" now match the 28px title-only subsection style. App Review still has six standalone 20px subsection headings pending a separate change; column headings remain 20px.
- 2026-11-01: Design principles headings now use the same title-only subsection style (`proj-h3` / `proj-h3-title`) as Exploration and the other labelled subsection titles.
- 2026-11-01: Renamed Installations subsection "Columns and filters" to "Customizing the view using columns and filters" in Notion, using Avigail's wording.
- 2026-11-01: Subsections are title-only across project pages. Hide the small label in `.proj-h3`; main section labels remain visible. This supersedes the label choice for the edge-state group; its visible title remains "Handling different app states".
- 2026-11-01: Installations edge-state image group now uses the section label "Edge cases" and title "Handling different app states", approved by Avigail and updated in Notion.
- 2026-11-01: In Notion, Installations Missing data is now three equal columns: explanatory text, Missing data screenshot, Server image. Removed Behind the scenes heading and its Figma Make and Cursor images at Avigail's request; removed the quote "Very good feature overall - thank you!". Page backed up outside the CMS before restructuring (40b35a9c-cf7a-815f-9a3c-c7cc24168ab5). The page now has 12 images.
- 2026-11-01: Added the heading "The app submission process" in Notion immediately before the existing App Review flowchart, using a single heading insertion without moving images.
- 2026-11-01: App Review The problem now puts paragraphs in half the row and the old-tool images in a quarter each. The problems list moves to the next row at half width and uses bullets without dividers.
- 2026-11-01: Installations Missing data uses equal text and screenshot halves too. Delivery & challenges now uses native bullets without horizontal dividers.
- 2026-11-01: Installations Solution default-view text and screenshot now use equal halves, matching Exploration.
- 2026-11-01: Installations Approach gives text half the article width and places both workaround images side by side in the other half, each a quarter of the article. Mobile stacks naturally.
- 2026-11-01: Installations problem heading uses the full article width so "apps" fits on the first line on wide desktops; narrower screens wrap naturally.
- 2026-11-01: AI Credits The problem and Approach now use native bullet lists without horizontal dividers, preserving the 1/3 + 2/3 split.
- 2026-11-01: Layout batch verified at desktop and 375px mobile. Preview: http://127.0.0.1:8817/projects/internal-app-review-system.html. Build passes; site validation reports one pre-existing missing image in installations-demo.html. Local only, no commit or push.
- 2026-11-01: App Review Delivery & challenges uses native bullets without horizontal dividers in both Process and Challenges, preserving the equal columns.
- 2026-11-01: App Review Approach uses equal Research process and Pain points columns, with native bullet lists and no horizontal row dividers.
- 2026-11-01: Main project sections share `--project-section-gap`: 120px desktop, 80px mobile. The AI Credits Solution widget wrapper uses the same gap instead of its former inline 32px margin.
- 2026-11-01: Installations Exploration uses equal text and image columns on desktop (`proj-shot-half`); mobile keeps the stacked layout.
- 2026-11-01: Installations The problem and Approach keep native bullet lists instead of converting them to bordered rows. Column splits, quotes and workaround screenshots stay in place.
- 2026-11-01: AI Credits Wallet's The problem and Approach both use a left statement column of 1/3 and right rows column of 2/3. The problem uses the scoped `proj-prob-lead` modifier; other project problem layouts keep their existing split. Mobile stacks both sections.
- 2026-10-14: Page and deck use the same grouped headings at the end: "Delivery & challenges" (Challenges as a sub-heading) and "Impact & next steps" (Next steps as a sub-heading), then Bottom line. Two screens removed at her request (Existing comment, Publishing loading state); 23 images left.
- 2026-10-14: Solution order on the page and in the deck: Redesigning the platform first (the seven points plus ONE image, the default Review report view, caption mentions the second tab with the previous report), then Deciding on the product areas, then the full screens. Notion lesson: update_content cannot match uploaded image blocks by their notion-file-block URL ("no matches"); to move or remove image blocks use replace_content with the full fetched markdown, after a BACKUP duplicate.
- 2026-10-14: Project page sub-headings (h3: Research, Design principles, Deciding on the product areas, and so on) are Plus Jakarta Sans 20px bold (700), like the section headings. Body text stays in the body font. Design system page row updated.
- 2026-10-14: Research and Design principles sit side by side in a two-column Notion block under Approach (text only, no images). Principle 4 reads "Keep the account managers in control" (her wording, kept). Columns stack on phones. The deck keeps them as two separate slides.
- 2026-10-14: Image captions rewritten on App Review Platform (25, page and deck): pattern `Label - what it shows or lets you do`, lowercase after the hyphen, no trailing period on the page, one term per concept (reviewer, developer, report). Draft and reasons: the-system/O-output/app-review-platform-captions/_process/02-copywriter-draft.md. Use the same pattern on the other pages. In the deck the product-area cards keep the bold label plus sentence form.
- 2026-10-14: Page order changed again: Solution (with all screens) now comes before Delivery and Challenges; Results and impact, Next steps and Bottom line are last. The deck follows the same order, with Delivery and challenges as one slide and Results, impact and next steps as one slide.
- 2026-10-13: Side menu rolled out to ALL project pages (consistency, her call), AI Credits included. Pages with fewer than 3 h2 list their h3s (App Pricing Page: its 5 numbered features + Bottom line). Prev/next project links sit at the bottom of the margins when the menu is present. Sub-sections in the menu were tried and removed. Pushed 2026-10-13.
- 2026-10-13: Anchor nav trial v2 (Installations only, wide screens): menu hidden before scroll. After scroll (about 104px) the site header and the sticky title bar hide and the project name (Plus Jakarta Sans) sits at the top of the left menu, click returns to top. Menu items copy the App Review deck side nav exactly (hover grey background only, text stays #555, active #0a0a0a 500, no radius, no transition); the site's top-menu nav a styles are reset for it. Previous-project link is left-aligned with the menu text. Top menu style (Projects, About & Contact) deliberately NOT changed.
- 2026-10-13: Side anchor navigation TRIAL on Installations only (local, not pushed). Left margin, numbered "01 TL;DR, 02 The problem..." in the App Review deck side-nav style, active item dark and 500. Wide screens only (min 1200px wide, 820px tall), hidden on mobile, appears once the sticky title condenses (so the title's bottom line never crosses it). Page list is ANCHOR_NAV in generate.js; code in style.css (end) and script.js (end).
- 2026-10-13: Installations headings follow the cheatsheet: The problem, Approach, Delivery, Results & Impact, Next steps, Solution, Bottom line. She likes Approach, Solution, Results & Impact, Next steps. App Review Platform still uses Process, Impact, Screens: ask before aligning it. generate.js renames a Solution h2 to Screens, so Installations is in SKIP_SCREENS to keep "Solution". Next steps text comes from the roadmap lines removed earlier (cancellation reasons, deeper filtering, inbox and email tools, discoverability).
- 2026-10-13: RULE, never delete or lose screens. Every image on a project page must still be on the page after an edit. In Notion, reusing an image's notion-file-block link MOVES the block, it does not copy it, so putting a screen in a new spot empties its old spot. Before and after any image edit, list every caption on the page and confirm none is missing. Do not replace an image to "swap" it without putting the old one back somewhere.
- 2026-10-13: Voice rule: she does not like marketing-like text. Write plain, factual sentences about what happened and what she did. No sales framing, no hype verbs, no "turned X into Y" style lines unless she picks them herself. Applies to subtitles, openings, Impact and Bottom line on every page.
- 2026-10-13: Installations: no "first page" wording in the subtitle or opening. She wants it stated that she shipped code.
- 2026-10-13: Installations restructured to the App Review Platform pattern (see its entry). She rejected every invented subtitle; her own original line with a verb added won. Lesson: start from her wording, not new copy.
- 2026-10-13: Local preview: port 8765 may be a stale server from an old session serving an old snapshot. Serve dist/ on a fresh port to check changes.
- 2026-10-13: Design principles section added to App Review Platform under Research (Staff-level interview prep). Role strip declined ("no"). Weaving the principles into the list declined ("no no"). Principles stay as a separate subsection in her wording.
- 2026-10-12: Deployed. Lesson: the project title is also hardcoded in PROJECT_META in generate.js (feeds the homepage featured card and the More work lists). When a Notion page is renamed, change PROJECT_META title too and grep the generated site for the old name.
- 2026-10-12: One session per batch is the default. A single project gets its own session only for deep work. Shared files (generate.js, dist/) make parallel sessions risky.
- 2026-10-12: Internal Review System renamed "App Review Platform".
- 2026-10-12: No numbers for time to publish exist. Impact stays directional. Tagline trimmed to "review cycles".
- 2026-10-12: TL;DR box built from her Claude Design canvas, variant F, three sentences. Design system spec updated.
- 2026-10-12: Section headings use Plus Jakarta Sans on all project pages.
- 2026-10-12: Last updated line from the Notion edit date, on project pages only.
- 2026-10-12: "Click any image to see it bigger" line added before the first image group.
- 2026-10-12: Widow rule enforced in CSS, not by tuning copy: `text-wrap: balance` on subtitles, `text-wrap: pretty` on project body paragraphs and list items (checked at 375, 477 and 1440px: no single word on a last line).
- 2026-10-12: The hero image (first image, before the first heading) is not clickable on project pages; all other images open the lightbox. AI Credits has no hero image (widget layout).
- 2026-10-12: Her request to deploy the page. Deploy only after she confirms the warning about what else changes on the live site.
- 2026-10-12: AI Credits is NOT started automatically. She starts it.

- 2026-10-26: Installations screen-plus-bullets layouts (proj-shot) now put the bullet text on the LEFT (cols 1-4) and the screen on the RIGHT (cols 5-12) on desktop; mobile stays screen then text. Selector: `.proj-content .col-layout.proj-shot > .col`. Local only, not pushed.
- 2026-10-26: Header scroll animation reverted to the pushed version (the softer and no-fade tries were dropped). Text beside screens (proj-shot) is top-aligned so bullets sit right under the section title.
- 2026-10-26: TL;DR box no longer bleeds past the page margins on desktop (margin -40px removed); its edges match the hero image.

- 2026-10-26: Scroll-linked case-study title and contents rail is implemented in `style.css` and `script.js`; title stays in flow so the article and hero geometry stay unchanged.
- 2026-10-26: At desktop widths up to 1300px, the three-column TL;DR stacks to keep its sentences readable. The fixed contents rail moves farther left to leave more space before the article.
- 2026-10-26: Final rail uses the original 190px width and 24–32px viewport offset, with padded selected/hover rows and no progress line.
- 2026-10-26 (local, not pushed): Side rail (.toc) root cause: its scroll update waited on requestAnimationFrame, which never fires in hidden or throttled panes, so --r stayed 0 and the rail stayed inert; it now updates straight from the scroll event. Rail, logo, menu and homepage content share --site-gutter. Homepage intro is Jakarta 600 at clamp(30px,3.6vw,48px) (28px mobile). Featured subtitles: no max-width, no balance wrapping, full width on mobile. Mobile condensed title no longer has translateY(-10px), so it centres with the prev/next arrows.
- 2026-10-31 (pushed): Homepage redesign so visitors see there are more projects above the fold. Separate featured cards removed; featured projects are the first, bigger rows of the list (no Featured label; she tried cards, a "+9" strip and a "3 of 12" label and rejected them). Years and stars removed from all rows, including More work on project pages (featured projects show there as regular rows). Row titles Plus Jakarta Sans 500; regular rows get random hover colours; featured hover lifts the title 2px only; `text-wrap: pretty` on featured subtitles and the intro. Intro lighter and smaller (Jakarta 500, up to 44px). Footer links, arrows and tagline are white. Lede text itself (Notion) unchanged. Design exploration: her Design canvas "Portfolio: More Projects".

- 2026-11-01: Fixed the contents menu title clipping behind the sticky site header on scroll. The desktop rail now starts 16px below the measured header height and tracks header resizing. Verified at 1440px, 1200px and 375px. Preview: http://127.0.0.1:8798/projects/ai-credits-wallet.html. Existing generated-site validation issues remain (missing images, malformed image alt text, stale featured links and generated assets).

- 2026-11-02 (local, not pushed): Project images have a moving gray gradient while loading, with a static placeholder for reduced motion. No icon or loading label. The generator now adds intrinsic image dimensions so the hero reserves space before JavaScript and TL;DR does not flash above it. Added image-size for reading dimensions. Featured order and previous/next navigation: Installations, App Review, AI Credits. AI Credits Problem stacks into one column; Approach keeps its prose and bullets together on the left, with her supplied free/premium credits image on the right, stacking on phones. The new image is saved in Notion. Removed the sentence under Design principles in AI Credits (four rules) and App Review (three rules) in Notion. Body paragraphs use at most eight of the main content grid's twelve columns on desktop, full available width on phones. Backup: BACKUP AI Credits Wallet 2026-11-02, at the Notion workspace root (40c35a9c-cf7a-81d1-b42c-d328cc0a8f53). Restored the missing installations-demo image from the main checkout's cache; npm run check passes across 20 HTML files. Browser checks pass at 1440px and 375px, including gradient animation, stable hero/TL;DR geometry, reduced motion, image placement and paragraph width. Preview: http://localhost:18973/ ; loader demo: http://localhost:18973/slow/projects/ai-credits-wallet.html (images delayed one minute for inspection only).
- 2026-11-02 follow-up (local preview): AI Credits Problem heading and content share an eight-column reading width on desktop; phones use full width. Intro-to-subheading gap is exactly 24px; subheading-to-list gap is 12px, verified at 1440px and 375px. Loader now follows her supplied reference: a broad vertical gray gradient (#c9c9c9 to #dedede), moving vertically over two seconds and reversing smoothly; reduced motion retains a static gradient. Preview: http://localhost:18973/projects/ai-credits-wallet.html?preview=compact#sec-the-problem . No deck changes in this session.
- 2026-11-02 follow-up: Moved the free/premium credits image from Approach to The problem in Notion, preserving all five image references. Problem now uses text across eight grid columns and the image across four; Approach is a single text column. Preserved 24px intro-to-subheading and 12px subheading-to-list spacing. Backup before the move: 40c35a9c-cf7a-8144-ae6a-f72c32f64a7f, moved to workspace root. Her Chrome reports prefers-reduced-motion: reduce, which explains the static loader she saw. The development preview server supports ?motion=on to explicitly animate its loader for inspection; this override exists only in the temporary preview server, not the published site or browser settings. Loader preview: http://localhost:18973/slow/projects/ai-credits-wallet.html?motion=on . Local only; no deck changes.
- 2026-11-02 loader refinement (local): Loading gradient now sits inside a temporary browser frame with a 28px gray toolbar and three dots. Frame and gradient use grid pseudo-elements over the image area, leaving captions outside; both disappear when loading finishes. The preview-only motion override targets the gradient pseudo-element. Verified at 1440px and 375px, including motion with reduced motion enabled in the preview and stable image height on completion. No content or deck changes.
- 2026-11-02 loader reference correction: Removed the browser toolbar and dots after clarification. The approved reference direction is an inset rectangular gray gradient panel surrounded by a pale outer frame (#f3f4fd to #dde0e9), with 5.7% inset. Only the inner gray gradient moves; the outer frame stays still. Both disappear when the image finishes. Local preview only; motion override remains preview-only.
- 2026-11-02 loader edge adjustment: Removed only the bottom inset from the pale loader frame. Top, left and right remain 5.7%; the animated gray panel now reaches the bottom edge.
- 2026-11-02 loader scope: Only .proj-hero gets the pale outer frame with the inset gray gradient and zero bottom inset. Every other project image uses the gray gradient alone, edge to edge, with captions outside. Verified both styles at 1440px and 375px.
- 2026-11-02 side-nav padding: Desktop contents rail now occupies the existing 240px left gutter and uses equal clamp(24px, 2vw, 32px) left/right padding. Article position is unchanged. This targets the side nav's internal padding, not the page's right margin. User approved the result.
- 2026-11-02 final batch for publication: Installations Exploration and Default view now put the heading and text in the left third, image in the right two thirds. On phones heading/text precede the image. Its Delivery & challenges label is now Delivery in Notion and navigation; generator supports either label. App Review Problem uses one third for text and two thirds for its two screenshots. Its four product-area cards now match TL;DR gray cards, with 20px padding, no border and 16px/600 titles. App Review and Installations hero subtitles use the available desktop width; Installations uses 18–20px to fit one line at 1440px and above. AI Credits keeps “three platforms” together in the Solution title; Behind the scenes and its Implementation image were removed in Notion at her request, leaving four images. Backup before removal: 40c35a9c-cf7a-81d3-923c-e910cc84ef75, moved out of CMS. Homepage introduction now reads: “I'm a senior product designer with 10+ years at Wix, working across complex systems: App Market, developer tools, and monetization flows.” She explicitly authorized publishing the complete batch and requested mobile checks.
- 2026-11-02 post-publication fixes: Restored the moved Installations Exploration heading to 700 weight and #0a0a0a; its parent row now retains the original 64px section gap, and the moved Solution heading retains --project-section-gap. Earlier placement exposed the secondary-heading rule's 400 weight and removed the original heading margin, which caused the reported regression. App Review Problem title now lives inside its left one-third copy column, aligned with the two screenshots at the top. Product-area cards use auto top margins on their bold final paragraphs so the last text baselines align across the row. Verified rendered heading weight, placement, section spacing, last-line alignment and overflow at 375px, 1440px and 1920px; site validation passes.
- 2026-11-02 App Review trial (local preview): Problem text and title now use the left half; the two old-tool screenshots stack in the right half with a 32px gap and their natural aspect ratios. Mobile keeps text first, then both images. Simplified the Review workspace card in Notion to “Built from scratch to replace the Google Doc manual reviews.” Simplified Review team management to “Role-based access: the manager assigns apps and oversees reviews.” Preview: http://localhost:18973/projects/internal-app-review-system.html?preview=stacked#sec-the-problem . This layout trial has not been published.
- 2026-11-02 App Review trial adjusted: Copy and its heading use eight columns (two thirds); stacked screenshots use the remaining four columns (one third). Natural screenshot ratios and 32px vertical gap retained. Verified at 375px, 1440px and 1920px. Preview: http://localhost:18973/projects/internal-app-review-system.html?preview=two-thirds#sec-the-problem . Still local only.
- 2026-11-02 App Review approval: She requested publishing the two-thirds copy / one-third stacked screenshots layout and the two shortened card descriptions. Added 80px top spacing before direct section h3 headings (submission process, directory, app page, review workflow, publish flow and team management), reduced to 64px on phones. Nested headings and principle cards retain their spacing. Layout and copy checks pass at 375px, 1440px and 1920px; site validation passes.

- 2026-11-05 (Developer Sale, local): the section label is now "Delivery" (was "Delivery & challenges"); the Challenges column stays inside it. Recipe lines updated to the new label. The other project pages in Notion still say "Delivery & challenges" until she says to rename them. The generator accepts both. Applied in Notion 2026-11-05 (backup "BACKUP Developer Sale 2026-11-05 (before App Market row and Delivery label)" at the workspace root). Also: the App Market screen joined the screens row (5 images, 4 across, the fifth wraps; Notion columns block with 5 columns renders `col-5`), and Impact has the lead on top with the rows left and the mockup right (CSS only).
- 2026-11-06 (pushed): Homepage intro replaced by the animated hero word drum (see Homepage structure). Hero copy lives in Notion Homepage "## Hero"; the old first-paragraph tagline and "## About me" stay in Notion, unused while the Hero section exists. Homepage side margins now 48px (was clamp(40px, 20%, 240px)); footer, About and project pages keep the wide margins. "See my work" button tried and removed. Not built yet: the canvas top bar in Jakarta.
- 2026-11-06 (pushed): With Reduce Motion on, the hero phrases fade instead of staying still (she has it on, so she saw no change at first). Everyone else gets the drum roll.
- 2026-11-08 (pushed): Top bar and mobile menu in Plus Jakarta Sans (name, subtitle, nav, Email me); name Bold 700. Open: top bar padding (~30px) vs homepage 48px margins; possible trim of font weights to 400/500/700.
- 2026-11-08 (pushed): Top bar side padding 48px on all pages (desktop), matching the homepage margins and the prev/next links on project pages. Mobile stays 20px.

- 2026-11-08 (local): Replaced the root and dist CV PDF with the supplied attachment. Both copies match the attachment byte for byte. Site checks report existing missing images, stale generated CSS/JS, homepage featured-link count and image-alt markup issues; no site code changed. Not committed or published.
- 2026-11-08 (local, supersedes the PDF replacement above): Both About and footer CV links now use the shared CV_EXPORT_URL Google Docs PDF export. Restored the archived repository PDFs; future CV updates come from Google Docs. Footer opens the export in a new tab with rel=noopener, matching About. Not committed or published.
- 2026-11-10 (local): Fixed mobile project top bar margins by removing the redundant 48px horizontal padding from body.proj-page #site-header. That higher-specificity rule overrode the mobile 20px padding. Project logo and hamburger now align with page content at 20px, including the scrolled state; desktop stays 48px. Checked home, About and Installations at 375, 393, 768 and 1440px with no overflow. Preview: http://localhost:18891/projects/app-installation-page-for-developers.html . Preview uses live HTML with local CSS/JS in /tmp/portfolio-topbar-preview. Not committed or published.
- 2026-11-11 (site review, waiting for her go to deploy): Hero sentences reordered in Notion so AI comes first ("on AI products.", then "in code with AI tools.", developer platforms, monetization flows, product and engineering, solo on Wix Developer Center, internal tools). Developer Sale subtitle finished ("...and let developers run their own sales"). About Key Achievements renamed in Notion to "App Review Platform" and "Installations Page" (ACH_LINKS accepts old and new names; her CV Google Doc still has the old names, so /sync-cv would bring them back until the doc is changed). Visible label "Monetisation" is now "Monetization" (data keys stay `monetisation`). Em dashes replaced with " - " in Notion on Coupons, API Keys, Pricing, Submit & Publish. `wrap()` now writes meta description, og tags and og:image (project subtitle and first screen) for link previews. OPEN: Coupons page is live with real figures (6x, 3-5x, 10x, 27%), against the no-numbers rule, her call; Pricing has "$0" and a "WIP" note, to fix in the Pricing rework she asked for; "CMS" tag unexplained; no "open to work" line; homepage thumbnails proposed for the three featured rows.
- 2026-11-11 Pricing Page Projects: improved IN PLACE at her word ("dont rebuild pricing, just make it better"); structure and all images untouched, text and captions only (Notion `update_content`). New subtitle ("Five pricing projects for Wix App Market developers, led by a free trial that became one of the platform's highest-converting ways to monetize"), plain intro, free trial in three short paragraphs with a directional result, shorter section headings (2. Usage-based pricing models, 3. Add a plan: from a modal to a full page, 4. Pricing comparison page), captions as `Label - text`, "$0" and the "WIP, results pending" note removed. NOT live until a deploy. To confirm with her: the free trial result wording ("most completed trials converted", "more than doubled", "far more subscriptions than discount coupons"), that she wrote the developer documentation and did the Shopify research (from her archive page), and the real status of Downgrade.
- 2026-11-11 WHERE HER NUMBERS ARE: Notion page "Portfolio archive" (35d35a9ccf7a80f1b6d8e4ed9c64683b, workspace root, not published) lists every metric per project, sorted by risk, and holds older write-ups (Wix-managed Free Trial, Downgrade plan, Components page). Use it only to write directional lines (most, more than doubled, several times); never copy the figures to the site. The site's git history only goes back to 1 Nov 2026.
- 2026-11-11 Homepage cover thumbnails: design only, in her Design canvas, Page 2 ("Homepage · cover thumbnails" desktop and mobile). Her covers for all 12 projects are in Figma "site covers" (file XZ44CqZng7O2iPz7egtEnw) and are the same images as the project heroes. Not built on the site.
- 2026-11-11 NUMBERS RULE CHANGED by her: rounded percentages and multiples are now allowed in project content ("add numbers, use percents and etc. not actual numbers"). Still never: dollar amounts, subscription, app or developer counts. CLAUDE.md and these notes updated to this rule on 2026-12-05. Added in Notion (not deployed): Pricing free trial (about 70% of completed trials converted, more than 10x the subscriptions of half-price coupons, installs to upgrades more than twice as often, apps with a trial more than doubled), Developer Sale (about a third of eligible apps joined, about 60% chose the maximum discount, sale pages converted about 8x better), Installations (about half of those who saw it took action). Installations "Discovery" still says "the majority ... discovered the page" while her archive says 37% of eligible developers: ask her which base is right. Not yet added: AI Credits (consumption grew about 15x), Payouts and Refund Flow (refund volume grew more than 3x; dollar figures only in the archive), Developer Sale year-over-year growth. No metrics exist for App Review, Collections, API Keys, AI Review Reporting; Submit & Publish only has absolute counts.
- 2026-11-11 Pricing, second pass at her word ("titles need to be bigger", "more interesting"): the five section h3s are now `## Label | Title` (Free trial | Moving checkout to the start of the trial; Pricing models | Letting developers charge by usage; Add a plan | From a small modal to a full page; Comparison page | Plans that are easier to tell apart; Downgrade | Letting users move down without losing them), with bold lead-ins ("The hard part was the migration.", "The result.", "The hard part was the rules.", "The balance.") built from her archive pages and the "Trial migration" meeting notes. Titles are mine, unconfirmed.
- 2026-11-11 more rounded metrics in Notion (not deployed): AI Credits TL;DR and Impact "Monthly credit use grew about 15x after launch"; Refund Flow "Refund volume more than tripled as the platform scaled". Payouts left without a number (archive has only dollar figures; chargebacks "about doubled" is not a design result). Homepage thumbnails: she approved the direction ("ok this works"): one piece of each project as a white card on light grey (#eef0f6), canvas Page 2; final covers need sharp Figma exports; not built on the site yet.
- 2026-12-05: She asked to remove the old blanket "no numbers (legal)" rule. CLAUDE.md and every rule line in these notes now state the 2026-11-11 rule: rounded percentages and multiples allowed, never dollar amounts or exact counts. Coupons, Developer Sale, AI Credits and Refund Flow figures are within it.
- 2026-12-05 REPUTATION FACTS she confirmed (for Impact rows and About): sole designer, end to end, on EVERY project on the site, AI Credits included; the only designer on Wix Developer Center for five years, owned every page, and other teams came to her when their work touched the Developer Center; the AI Credits components are reused by other teams' designers; Installations was developers' most requested page (requested by developers); on Installations she shipped part of the page in code with the developers and the R&D team praised her for it. No praise quote about working with her exists yet. At Wix ADI she did not hire or train later designers (do not claim it). App Reviews Revamp: nothing later built on it, so "It did set the direction" overclaims; proposed "It explored how reviews and AI detection could work". API Keys is live in All work, not archived.
- 2026-12-05 DONE and pushed on her word ("Looks good, push"); the other session's uncommitted homepage hero-paths work was left out of the commit: reputation lines added on her go ("Yes, add them"). Notion: AI Credits row "Reused across Wix" (replaces "The shared component"); Installations heading "Developers adopted their most requested page" plus a "Praised by R&D" row; AI Review Reporting "set the direction" replaced with "explored" in the TL;DR, the Impact heading ("Not shipped, but explored the direction") and the Impact text; About Key Achievements: Developer Center paragraph ends "Other teams came to me when their work touched the Developer Center.", Installations ends "...to shipped code, praised by the R&D team." Same two About edits made in her CV Google Doc (1k96v_RDnLF1MwT3K43FXrcU0St67WObuXRArSz6AqSw) so /sync-cv keeps them. The role line is NOT in Notion: generate.js adds "Sole designer" to the tags row above every project title (`proj.role || 'Sole designer'`; set `role` in PROJECT_META to override one page). style.css: `.pm` is nowrap; on phones the tags row wraps (gap 4px 8px, max-height 52px) because Developer Sale and Pricing have too many tags for one line. Checked at 1024px and 375px on all 12 pages. The local `Avigail Bahat CV.pdf` (copied into dist) is from 14 Oct and does not have the new lines; re-export it with /sync-cv before a deploy. Preview: `.claude/launch.json` "ab-portfolio-preview" serves a scratchpad copy of dist on port 8803 (the Documents folder cannot be served directly; port 8801 is held by an older server).

- 2026-12-05 About: Developer Center achievement now uses the CV's longer wording ("from permissions and webhooks to monetization, payouts, listing, user and review management"), her call, so About and CV match and /sync-cv will not change it. About Tools no longer lists "Work:" (she removed it from the CV).
- 2026-12-05 NAMING: always write "Developer Center" in full, never "Dev Center" (her call).
- 2026-11-11 Submit & Publish Widget REBUILT in Notion to the page system (sixth converted page; NOT deployed, waiting for her go). Backup: "BACKUP Submit & Publish Widget 2026-11-11" at the workspace root. Sources: her PDFs "Submissions UX doc" (47 pages: problems, references, options with pros and cons, wireframes on pages 38 to 43) and "Auto update & publish - ux doc" (261 pages: what auto-publishes, competitors, flows); "Auto generated app settings ux" is a different project. Layout: same branch as AI Review Reporting (slug added to the plain-bullets list in `projectPage` and to the `:is(...)` CSS lists; 'Early wireframes' is a title-only h3). Problem = old submissions tab screenshot 2/3 + title and text 1/3; Approach = blockers list 2/3 + text 1/3, then "Early wireframes" with the options line and two wireframes; Solution = text, three bullets, the eight screens in 2-up rows; `## Iteration | Auto-publish for live apps` with its five screens; Delivery is ONE paragraph (her word); Impact is one paragraph, no Bottom line. Three new images uploaded (old tab, two wireframes). The Notion upload URL is not reachable from the cloud sandbox: upload through Chrome from a page on avigailba.com (file input + fetch to the upload URL; CORS is allowed). All section titles unconfirmed. Impact has "more than a thousand times, across hundreds of apps" (she said ok to the line; it is a rounded count, check with her). OAuth removed from the "still needs review" list (her doc says OAuth already auto-publishes). The mid-page 2024 date mention became "Two years after launch". Cover idea for this project: the dark widget states from Figma "Submissions Summary panel" (StnhwYrTi1uTAE461CKNG4, node 1712-19896), not made yet.
- 2026-11-11 DEPLOYED: AI-first hero, quick fixes, Pricing rework, rounded metrics, homepage cover thumbnails on the three featured rows (`covers/<slug>.jpg`, copied to `dist/images/cover-<slug>.jpg`; `.row-cover`). The generator cannot run in the cloud session (no Notion key): previews are injected into the live page in Chrome. "CMS" tag = projects that use databases (Wix CMS); keep as is. Installations "Discovery" question dropped by her.
- 2026-11-11 IMPORTANT, hosting: avigailba.com is served by VERCEL (response header `x-vercel-cache`), which builds on every push to `main`. Re-running the GitHub Actions workflow (`workflow_dispatch`) does NOT update the live site. After a Notion-only change, push a commit (for example this notes file) to rebuild. Check a deploy by fetching the page in Chrome and reading the HTML, not by the Actions result.
- 2026-11-11 Notion pitfall: on the first `replace_content` with new `file-upload://` images inside columns, Notion moved one new columns block to the top of the page and kept old captions. Always fetch after a replace, compare the order, and send the full page again with the `notion-file-block://` refs it now shows.
- 2026-11-11 Submit & Publish, second pass (her "yeah"): hero replaced with a cover made from two dark widget states (Figma "Submissions Summary panel", page "Widget states - archived"); the old hero screenshot moved into Solution (it has no caption: add one in Notion by hand, the tool cannot caption an existing image). Iteration got a 3-up row from Figma "Auto publish _ update" (zKIrU5vf6OxLPV3HEMoIWF, page "Minor changes flow"): Unpublished changes, Publish modal, Changes published. Her FigJam "Submission _ update widget states" (wJDStNW3nL6ArGBcLD66in) holds the full states matrix.
- 2026-11-11 Submit & Publish, third pass (her notes on the live page): cover is now the 5-blockers widget plus the open checklist panel ("cover is nice"); old submissions tab recropped (whole Wix Developers bar); Approach title is "One organized list of blockers" with her reason (one list instead of looking at the code, the team sees each status); the old hero screenshot was REMOVED from Solution on her word ("remove hero from here"; it is in the Notion backup). New `### Where it is today` under Impact with two current product screenshots she sent: these are NOT her design (her words), the dedicated publish status page (App Distribution) was her idea and the team built it; the text and captions say so.
- 2026-11-12 API Keys Page and Coupons Page REBUILT to the page system and pushed on her word ("push all and make live"). Backups at the Notion root: "BACKUP API Keys page 2026-11-11", "BACKUP Coupons Page 2026-11-11". Both use the AI Review Reporting branch (slugs added to the plain-bullets list and the `:is(...)` CSS lists; title-only h3s in `subsectionTitles`). Sources she sent: "API KEYS UX.pdf" (130 pages: goal, open questions, wireframes) and "Coupons UX wireframes.pdf" (98 pages: why, how it is done today, spec, statuses and actions table on page 26, edge cases), plus Figma "Dev Center Coupons" (9vIlVkKgzFtk4EKhk9LWi8; pages Actions, Deactivate coupon, Add coupon, Errors and more).
  - API Keys: Problem plain (agencies as first users, one-time visibility); Approach = reveal screen 2/3 + "One moment to get it right"; "Early wireframes" (two from the PDF); Solution = permissions screen + four design decisions; "Generation flow" and "Management" rows (all eight old screens kept); Delivery "Open questions first" (from the PDF's open questions); Impact one paragraph. Bottom line folded into Approach.
  - Coupons: hero REPLACED at her suggestion with a cover made from the active coupons table (Figma screenshot, slightly soft: a sharp export of "Coupon list - active" would fix it; the old hero is in the backup); Problem plain with "How it worked before" (support request, about seven work days, a form, no management; "47 requests in Q1" left out as a raw count); Approach = statuses and actions table + "Rules first, then screens"; two wireframes; Solution = active list + four design decisions; "Creating and managing" 3-up; new "Deactivating a coupon" 3-up from Figma; Delivery "Where coupons meet pricing"; Impact keeps 6x, 3 to 5x, 10x, 27%.
  - All section titles are unconfirmed. Preview method that worked: inject into the live page in Chrome, add a "PREVIEW" bar and block links to other pages (a click on prev/next loads the real page and loses the preview).
  - Notion again hoisted column blocks to the top on the first `replace_content` with uploads; the second full replace with `notion-file-block://` refs fixed the order.
- 2026-11-22 TL;DR problem sentences (her rule: the first TL;DR sentence states the problem, not what she did). Rewritten in Notion: App Review Platform ("The internal app review tool was stale, with an unclear structure and without features reviewers needed, so it needed a rebuild."), Installations ("Developers had no way to see who installed their apps, so they emailed support for basic usage data."), AI Credits (problem = a new credits billing model to explain; the "runs in all of them" line moved to the result sentence). The other converted pages already open on the problem. Pushed on her word.
- 2026-11-29: Homepage hero words: the drum roll was replaced by the spring slide from the "animated hero" component she picked (old phrase up and out, new phrase springs in from below). Only the motion was ported, in plain JS in script.js; no React, Tailwind or framer-motion. Phones, tablets and Reduce Motion keep the fade. She approved it in the local preview.

- Side-menu follow-up (2026-12-13): removed the end-of-page visibility cutoff. The desktop menu remains available at every scroll position.

- Mobile header follow-up (2026-12-13): restored reliable minimization after 56px of scrolling, including when the browser is resized from desktop to mobile or the page loads already scrolled. The compact header shows the 22px project title and collapses tags, subtitle and presentation link. No mobile section dropdown added.

- Mobile footer follow-up (2026-12-13): compact project header hides and becomes inert when the footer reaches the bottom of the pinned title bar; it returns when scrolling back up. Desktop menu behavior unchanged.

- Desktop footer correction (2026-12-13): her screenshot clarified that the desktop side menu should disappear at the footer. It remains visible through More work, then fades out when the footer approaches the menu bottom and returns on upward scrolling. Removed the white menu background that cut into the dark footer. This supersedes the earlier always-visible footer trial.

- Mobile restoration (2026-12-13): she requested mobile exactly as before this task. Restored the original project title markup and mobile scroll script from the starting revision, including previous/next buttons, title minimization and More work behavior. Removed the new mobile footer-hiding rule. Desktop retains the new centered section menu, no side previous/next links, and hiding before the footer. This supersedes the mobile trial notes above.

- Original mobile scroll fix (2026-12-13): retained original mobile markup, arrows, styling and More work observer. Corrected the initialization bug: mobile detection now runs on scroll and resize, with an initial update, instead of being captured once at page load. This restores the compact header when resizing a desktop preview to mobile or opening at a scrolled position.

- Menu animation (2026-12-14): shortened desktop section menu fade and slide transitions to 120ms, from 300ms opacity and 400ms movement, for a quicker disappearance at the footer.

- Menu animation follow-up (2026-12-14): removed sideways movement. Desktop menu now uses only a 120ms opacity fade.

- Earlier menu fade (2026-12-14): desktop menu now starts its 120ms fade when the footer is 120px below the menu bottom, previously 16px.

- Publication authorized (2026-12-14): she asked to make the reviewed menu live. Final desktop behavior: numbered section menu centered from the top; no desktop previous/next project links; fade only, 120ms, starting 120px before the footer reaches the menu bottom. Mobile retains original title and previous/next controls, with reliable minimization after resizing. No Notion content writes required for this code-only change. Deploy rebuilds all pages from current Notion content.

- 2026-12-16 (local trial): left-aligned project header titles, subtitles, tags and presentation links with the case-study content in shared CSS. Applies to expanded and compact headers on desktop and mobile. No content edits, commit or publication.

- 2026-12-16 (local trial follow-up): moved the desktop project section rail from vertical center to align its first link with the project title. It stays pinned at that height while scrolling; existing section selection and footer fade retained. Mobile and About navigation unchanged. Not committed or published.

- 2026-12-16 (local alignment correction): her screenshot clarified that the first navigation item should align with the eyebrow (year and tags), above the project title. Updated the rail anchor accordingly. Not committed or published.

- 2026-12-16 (local navigation label trial): added the project title as a small bold label above the desktop section links, aligned with the eyebrow. Updated the generator and existing local project HTML for preview. Not committed or published.

- 2026-12-16 (local navigation label sizing): increased the project label from 14px to 18px and used Plus Jakarta Sans to match the title typography. Section links stay at 14px. Not committed or published.

- 2026-12-16 (local navigation label adjustment): moved the project title label up 2px without shifting the section links. Not committed or published.

- 2026-12-16 (local navigation label adjustment): moved the project title label up another 1px, now 3px above its original position. Not committed or published.

- 2026-12-16 (local baseline alignment): she clarified that the year, category and role should share the navigation title text baseline. Raised the navigation label another 3px based on her screenshot, now top: -6px. Section links stay in place. Not committed or published.

- 2026-12-16 (local section label typography trial): her reference uses small muted monospace labels in normal capitalization. Applied a system monospace stack at 14px with 0.04em tracking to project section eyebrows, TL;DR labels and screen explanation labels; removed uppercase transforms. This requested trial overrides the usual Roboto label font. Large headings unchanged. Not committed or published.

- 2026-12-16 (local project metadata typography): matched the year, category and role labels to the section labels using the same system monospace stack, 14px size, normal weight, 0.04em tracking and muted gray. Not committed or published.

- 2026-12-16 (local label font correction): she requested Roboto as in the design system. Replaced the trial monospace font with Roboto for project section labels, TL;DR labels, screen explanation labels and year/category/role metadata. Retained 14px size, normal capitalization, muted gray and 0.04em tracking. Supersedes the monospace trial notes above. Not committed or published.

- 2026-12-16 (local spacing and label sizing): widened inner-page side margins to clamp(64px, 22vw, 280px) on desktop and 28px on mobile, including project titles and More work. Increased project section and TL;DR labels from 14px to 16px in Roboto; year/category/role remain 14px. Not committed or published.

- 2026-12-16 (local right gutter navigation trial): added stacked Previous project and Next project text links in the right gutter at desktop widths (1200px+), aligned with the eyebrow. Destination names appear in native hover tooltips. Navigation follows existing project order and fades with the section rail before the footer. Mobile retains its existing controls. Moved title initialization before navigation generation so the local project-label addition builds correctly. Not committed or published.

- 2026-12-16 (local right navigation styling correction): reused the design system project navigation button classes (proj-nav-btn, proj-nav-name, link-label) for blue text and underline on hover. Both arrows now follow their labels, using the design system Tabler icons. Removed the custom muted text style. Not committed or published.

- 2026-12-16 (local right navigation trial removed): removed the right-gutter previous/next project buttons and their CSS/JS at her request. Existing mobile navigation and left section menu retained. Not committed or published.

- 2026-12-16 publication authorized: she requested “make it live” after removing the right-gutter buttons. Final changes: left-aligned project headers; project title above the top-aligned section rail; wider inner-page gutters; normal-case 16px Roboto section labels and matching 14px metadata. Full Notion build completed (16 pages, no fetch/download errors). JavaScript syntax, menu positioning checks and diff checks pass. Site validation reports only the documented missing installations demo image and outdated homepage featured-link assertion.

- 2026-12-16 (new local trial, not published): added blue “→ Next project” and “← Previous project” links below the desktop left section menu, next first. A thin #ebebeb divider separates them from section links. Uses existing project order and navigation hover styles; no right-gutter buttons. Not committed or published.

- 2026-12-16 (local menu item refinement): next/previous project links now use the same muted color, typography and hover behavior as section navigation items. Retained the divider and leading arrows. Not committed or published.

- 2026-12-16 publication authorized for the left-menu project navigation (her “nice push”): next then previous, leading arrows, same muted styling as section items, thin divider above. Full Notion build completed with 16 pages and no fetch/download errors; all 12 project destination pairs match existing project order. Syntax and diff checks pass; site validation retains only the two documented existing issues.

## Project typography preview (2026-12-16)
- Requested a local preview of a reduced seven-style scale, using App Review Platform as the sample. Added a temporary `seven-style-preview` style block to `dist/projects/internal-app-review-system.html` only. Shared CSS, generator and Notion are unchanged. Rebuilding replaces this prototype.
- Desktop: Jakarta 48 bold page title, 32 bold section title, 20 bold subheading, 16 semibold card title; Roboto 16 regular body, 16 bold emphasis, 14 regular small text. Section labels and principle numbers use small text. Mobile title reuses 32, condensed title reuses 20.
- Preview served at http://localhost:8893/projects/internal-app-review-system.html from `/tmp/portfolio-seven-styles-e79062d7`, with review-hero assets copied into that preview. HTML, shared CSS, hero CSS/JS and hero image return HTTP 200. Browser access host unavailable, so visual and responsive review remain pending. Nothing committed or deployed.

- Extended the local seven-style preview to Installations and AI Credits Wallet at her request. Reused the same scale, with typography overrides taking precedence over project-specific selectors. Added each hero asset directory to the temporary preview. Content, shared CSS and generator unchanged; preview only.
- Restored 16 missing screenshot assets into the temporary preview from existing local worktree builds. Both additional preview pages and their directly referenced local images, CSS and scripts return HTTP 200.
- Requested design principles to match the existing design system TL;DR component. All three preview pages now reuse `proj-tldr`, `proj-tldr-grid`, and `proj-tldr-col-label`: gray cards, 20px padding, 8px corners, 24px gap, 16px semibold titles and 16px body. Removed decorative numbering from the presentation; retained all titles, descriptions and tags, with tags as plain small text. Four cards use 4/2/1 columns; three use 3/1. Local prototype only.
- Corrected principle card layout after feedback: two columns on desktop/tablet for all three previews, one column on phones. TL;DR appearance retained. Supersedes the 4/2/1 and 3/1 principle layouts above.
- Clarified principle layout: four columns on desktop, two below 1100px, one below 768px. Fixed inherited TL;DR child grid spans by setting `grid-column: auto`, which was missing in the previous prototype. App Review has three cards in the four-column grid. Added direct `#design-principles` anchors to previews. Supersedes the two-column direction above.

- Publication requested after approving the previews, with additional requests to ensure section titles are updated, restore principle numbering and match About navigation. Promoted the typography to shared CSS and the component markup to the generator; updated design-system typography and demos. Preserved upstream next/previous project navigation while syncing with main.
- Final validation: full Notion build succeeded (16 pages, 157 cached images, no fetch/download errors). Headless browser checks at 1440, 1000 and 375px confirm 48px page titles, all 32px section titles, 20px subheadings, numbered four/two/one-column principles with no horizontal overflow. About active section, hash navigation, footer fade and phone visibility pass. Design-system seven-style list and four numbered demo cards pass; screenshots reviewed. Corrected the existing homepage featured-anchor check to permit the `row-cover` class; `npm run check` now passes for 20 HTML files.

## Worked with column (2026-12-24, local, not pushed)
- Desktop project header facts row is now Role, Worked with, Focus, Year. Values live in `PROJECT_META` (`worked:`) in generate.js, not in Notion; the column is left out when a project has no value (Development Site Creation). Rule she agreed: at most 3 items, "Product" first, then the partners that make the project different; no Wix-only words ("billing team", not "Premium team"; "designers", not "vertical team designers").
- Values: Installations "Product, data, legal"; App Review "Product, account managers"; Voice to Brief "Independent, AI tools"; AI Credits "Product, designers, legal"; Developer Sale "Product, account managers"; AI Review Reporting "Independent project"; Collections "Product, other product teams"; Payouts "Product, Design System team"; Refund Flow and Pricing "Product, billing team, legal"; Submit & Publish "Product, account managers, content"; API Keys "Product, developers, content"; Coupons "Product, account managers".
- Her full answers (kept out for length): Installations also content and AI tools; Payouts also developers and content; AI Credits also developers and business.
- Layout: 4 columns (1fr 1.5fr 1fr .5fr) above 1100px, 2 x 2 between 769px and 1100px. At 1440px no Worked with value wraps; Focus still wraps on Developer Sale and Pricing (existing, the "CMS" tag). Mobile unchanged (facts row is desktop only).
- Build gotcha: a Notion API timeout during `node generate.js` writes project pages with empty bodies (about 11 KB instead of 22 to 34 KB). Check page sizes after every build and rerun if they shrink.

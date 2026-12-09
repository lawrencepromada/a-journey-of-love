# A Journey of Love

## Developer Documentation

A cinematic, responsive, static homepage for **A Journey of Love**, the personal keepsake website for **Peter Kisakye Zimula** and **Shaneil Nelson Lisa Marie**. The project is part of **THE ZIMULAS** digital story and presents approved photographs, milestones, and a warm invitation for loved ones to contribute memories.

This repository contains no framework, build pipeline, database, server-side application, API integration, package dependency, or paid service. It is intentionally implemented with separated vanilla HTML, CSS, and JavaScript files so that it can be opened locally, hosted on a basic static host, archived, and maintained by developers or family members with entry-level web experience.

The current website emphasizes:

- A dark, cinematic visual identity.
- Editorial-style Playfair Display typography paired with DM Sans interface text.
- Warm gold and cream accents.
- Large, carefully cropped photographs.
- A fixed, translucent navigation header.
- Responsive layouts for desktop, tablet, and mobile screens.
- Semantic HTML sections and meaningful image alternative text.
- Existing navigation behavior and accessible mobile menu controls.
- A static contribution prompt with a clearly marked temporary email placeholder.

This document is written for developers, maintainers, contributors, reviewers, and website administrators. It explains the codebase, setup procedure, asset structure, responsive behavior, extension patterns, deployment options, testing checklist, accessibility considerations, security expectations, and known publishing limitations.

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [Live User Experience](#live-user-experience)
3. [Technology and Constraints](#technology-and-constraints)
4. [Repository Structure](#repository-structure)
5. [System Requirements](#system-requirements)
6. [Local Development Setup](#local-development-setup)
7. [Running the Website](#running-the-website)
8. [Page Architecture](#page-architecture)
9. [HTML Documentation](#html-documentation)
10. [CSS Architecture](#css-architecture)
11. [JavaScript Behavior](#javascript-behavior)
12. [Image and Asset Strategy](#image-and-asset-strategy)
13. [Complete Asset Inventory](#complete-asset-inventory)
14. [Responsive Behavior](#responsive-behavior)
15. [Navigation and Scroll Behavior](#navigation-and-scroll-behavior)
16. [Typography and Brand Direction](#typography-and-brand-direction)
17. [Accessibility Guidelines](#accessibility-guidelines)
18. [Content and Copy Guidelines](#content-and-copy-guidelines)
19. [Adding a Photograph](#adding-a-photograph)
20. [Adding or Editing Sections](#adding-or-editing-sections)
21. [Contribution and Contact Configuration](#contribution-and-contact-configuration)
22. [Testing and Quality Assurance](#testing-and-quality-assurance)
23. [Deployment](#deployment)
24. [Deployment Environment Notes](#deployment-environment-notes)
25. [Performance Considerations](#performance-considerations)
26. [Security and Privacy](#security-and-privacy)
27. [Browser Compatibility](#browser-compatibility)
28. [Troubleshooting](#troubleshooting)
29. [Known Limitations](#known-limitations)
30. [Maintenance Procedure](#maintenance-procedure)
31. [Release Checklist](#release-checklist)
32. [Developer Workflow Examples](#developer-workflow-examples)
33. [Change Log Guidance](#change-log-guidance)
34. [License and Rights](#license-and-rights)
35. [Quick Reference](#quick-reference)

---

## Project Overview

The website serves as a digital keepsake rather than a transactional or application-style product. Its purpose is to present the couple's names and story, organize approved photographs into a polished visual narrative, and provide an entry point for family and friends to share memories.

The project should remain focused and restrained. It is not intended to become a commercial, social media, wedding vendor, payment, booking, or CMS platform. The homepage's visual hierarchy is designed to evoke cinema, a printed keepsake, and an intimate family archive. Every implementation choice should support that purpose and avoid unnecessary JavaScript or third-party infrastructure.

The website identity must remain:

- **Title:** A Journey of Love
- **Brand:** THE ZIMULAS
- **Person one:** Peter Kisakye Zimula
- **Person two:** Shaneil Nelson Lisa Marie

These values should not be renamed or restructured without an explicit content or legal approval process. The names should not be normalized into different spellings, abbreviations, or inferred surnames.

The cinematic look is maintained by combining:

1. A full-height hero section.
2. A fixed dark header.
3. Large serif display headings.
4. Small uppercase labels with tracked letter spacing.
5. Warm neutral section backgrounds.
6. Dark footer and final call-to-action sections.
7. Gold accent lines and ornamental emphasis.
8. Editorial image crops with no stretched or distorted photographs.

No original photographs should be deleted as part of a visual update. If an asset is unsuitable for the homepage, it should remain in the asset directory unless a responsible maintainer intentionally removes or archives it. The preferred workflow is to add, assign, and crop an image rather than replace or overwrite existing approved media.

---

## Live User Experience

On desktop, the homepage opens with a fixed header above a cinematic full-height hero. The hero includes the couple's names, a short introductory line, and a link to the story section. The large photograph is layered beneath a dark shade and gradient so the nameplate remains readable.

The user then encounters:

- An introduction explaining that the journey is composed of everyday moments.
- A moments and chapters section.
- A larger first chapter image and two supporting chapter images.
- A separate curated memory gallery for additional photographs.
- A centered quote band.
- A loved-ones section with a supporting candid image.
- A memory contribution prompt.
- A footer with the brand title and a back-to-top control.

On tablet and mobile, the desktop navigation collapses into a menu button. The sections become one-column or two-column layouts as appropriate. The hero switches to portrait-oriented media and the page retains a safe, readable text and control scale.

The mobile menu:

- Opens when the menu button is activated.
- Closes when a menu link is selected.
- Closes when Escape is pressed.
- Moves keyboard focus back to the menu button after an Escape close.
- Updates aria-expanded and aria-label values.
- Preserves the fixed header behavior.

This behavior should remain intact when adding new navigation links or changing section names.

---

## Technology and Constraints

The site intentionally uses only:

- HTML5.
- CSS.
- Browser-native JavaScript.
- Locally stored image and photograph assets.
- Google Fonts loaded through stylesheet links.

It does not require:

- npm or pnpm packages.
- A node server.
- React, Vue, Angular, Svelte, or another framework.
- A JavaScript bundler.
- A database.
- A REST or GraphQL API.
- Authentication.
- A paid CMS.
- Serverless functions.
- Analytics.
- Cookies.
- A production build step.

The lack of dependencies is a feature. It makes the project easier to review, copy to a flash drive or server, preserve for family use, and deploy on almost any static web host.

One external resource remains for typography: Google Fonts. This is optional from a technical standpoint, and fallbacks are provided in CSS. If a fully self-contained deployment is required, download approved font files, store them under an assets or fonts directory, and update the CSS font stacks and remove external font loading tags. The project should not adopt a font package or remote API solely for that purpose.

The static email action is not an implementation of a real submission system. It opens the visitor's email application with a preformatted subject and must be replaced before launch with a real, consent-reviewed contribution method.

---

## Repository Structure

The project root is the `journey-of-love` directory. A typical structure is:

```text
journey-of-love/
|-- README.md
|-- index.html
|-- assets/
|   |-- photograph files
|-- css/
|   `-- style.css
`-- js/
    `-- main.js
```

### index.html

`index.html` is the complete document for the homepage. It includes document metadata, external font references, local stylesheet and script references, the fixed header, navigation, main sections, and footer.

All visible page content is in this file. If a word is visible to a site visitor, it should generally be found and reviewed in `index.html`, except for text that is generated dynamically by JavaScript.

### css/style.css

`css/style.css` contains all layout and visual styling. It includes:

- CSS custom properties.
- Global reset rules.
- Header and wordmark styling.
- Hero layout and image positioning.
- Text and button styles.
- Story and moments sections.
- Memory gallery grid.
- Quote band.
- Loved-ones layout.
- Contribution section.
- Footer.
- Tablet and mobile breakpoints.
- Reduced-motion support.

Avoid scattering inline CSS into `index.html` unless an isolated, content-specific change cannot be expressed cleanly in the stylesheet. A new section should receive reusable CSS classes where possible.

### js/main.js

`js/main.js` controls:

- Mobile menu open and close behavior.
- Escape-key handling.
- Menu link close behavior.
- Focus restoration after Escape close.
- Navigation active-state updates during scrolling.
- The dynamically generated copyright year.

The script should remain defensive. Every element lookup should account for the possibility that an element is absent when the script is reused on another page or during an incomplete development state.

### assets/

`assets/` contains the original and newly supplied real photographs used by the site. Do not place generated or stock imagery in this directory as a substitute for unapproved personal photographs.

The assets include landscape and portrait photographs, wedding document scenes, family scenes, and formal group photographs. Filenames may be descriptive or generated by a device. Filenames should not be renamed casually because HTML and CSS references may break. If renaming is necessary, use a controlled find-and-replace review.

Use names with exact case and spaces on case-sensitive hosts. For example, a filename containing `AM (1).jpeg` must be represented exactly in the HTML reference.

---

## System Requirements

For local development, the minimum requirements are:

- A modern browser such as Edge, Chrome, Firefox, or Safari.
- A text editor or integrated development environment.
- Optional: Python 3 for the standard local HTTP server.
- Optional: Node.js if a maintainer prefers a static development server.
- Optional: VS Code Live Server or a similar editor extension.
- Internet access only for external Google Fonts or if using a live browser that must access them.

No database client, web framework, build tool, or package manager is required to use the website itself.

If using Windows, PowerShell is suitable for starting a local server. If using macOS or Linux, the same Python command can be run from a terminal. A simple static server is recommended instead of opening the file through `file://` because it better mirrors hosting behavior and avoids browser inconsistencies for scripts and paths.

---

## Local Development Setup

1. Clone or copy the project to a local directory.
2. Open the `journey-of-love` directory in VS Code or another editor.
3. Confirm that these primary files exist:
   - `index.html`
   - `css/style.css`
   - `js/main.js`
   - `assets/`
4. Confirm that the assets are readable and are not accidentally nested in another folder.
5. Open a terminal at the project root.
6. Start a static server.
7. Visit the local address in a browser.
8. Open developer tools and check the Console and Network panels.

No dependency installation step is required.

If a maintainer has received a ZIP export instead of a Git clone, extract the project while preserving the directory structure. Do not move `index.html` away from `css/`, `js/`, and `assets/`.

---

## Running the Website

### Python local server

From the project root:

```powershell
python -m http.server 4173
```

Then open:

```text
http://127.0.0.1:4173/
```

If Python is invoked as `py` on a Windows machine:

```powershell
py -m http.server 4173
```

To serve an explicit directory:

```powershell
python -m http.server 4173 --directory "D:\Development\journey-of-love-homepage\journey-of-love"
```

### VS Code Live Server

With a Live Server extension installed:

1. Open `index.html`.
2. Select the Live Server start action.
3. Use the address shown in the browser or editor.
4. Keep Live Server running while editing.
5. Reload the page after asset or cache changes.

### Direct file opening

The file can technically be opened directly, but a local server is strongly recommended. A server is closer to deployed hosting behavior and makes relative paths and browser security behavior predictable.

---

## Page Architecture

The page is organized into sections identified by ids:

- `#top`: the page header and back-to-top target.
- `#main`: the main content landmark.
- `#story`: the introductory story section.
- `#moments`: the moments and chapter section.
- `#gallery`: the additional memory gallery grid.
- `#voices`: the loved-ones section.
- `#share-memory`: the contribution call-to-action.

The header links should stay synchronized with these sections. If a section is renamed or moved, update both the section id and navigation href.

The document hierarchy is:

1. Header.
2. Main.
3. Hero section.
4. Intro section.
5. Moments section.
6. Quote band.
7. Loved-ones section.
8. Contribution section.
9. Footer.

The hero uses an `h1` with the couple's names. Major sections use `h2` elements. Chapter cards use `h3` elements. This hierarchy should be preserved by future edits.

---

## HTML Documentation

The HTML begins with `<!doctype html>` and uses `lang="en"`.

Important document metadata includes:

- UTF-8 character encoding.
- Responsive viewport settings.
- Theme color.
- Page description.
- Page title.
- External font preconnect and stylesheet links.
- Local stylesheet link.
- Deferred JavaScript loading.

The deferred script loads after the HTML has been parsed, allowing the DOM to be ready when selectors execute.

### Skip link

A skip link appears before the header and allows keyboard users to jump to the main content. It is visually hidden until focused.

Do not remove this link as part of a visual cleanup. It is an important keyboard navigation feature.

### Header

The header includes:

- A text wordmark.
- A decorative symbol marked as presentational.
- A mobile menu toggle button.
- A navigation landmark.
- Links to the major sections.

The wordmark has an aria-label that describes it as the homepage link. The strong text inside should remain "THE ZIMULAS" and the subordinate text should remain "A JOURNEY OF LOVE".

### Hero

The hero uses a CSS background image rather than an `<img>` element. This is intentional for a full-bleed, editable cinematic composition. The hero has a role and aria-label that describe the visual. The text content remains real HTML and is not baked into the image.

The hero hierarchy should preserve the full names and ampersand. Do not abbreviate or combine names into an invented monogram.

### Story section

The story section is intentionally broad and avoids invented personal history. It focuses on shared life, ordinary days, defining moments, quiet strength, and memories.

It should not be expanded with fictional dates or milestones unless those facts have been explicitly supplied and approved.

### Moments and chapter cards

The moments section uses a three-card chapter grid. The first card is larger and the next two are smaller. The cards use CSS background images and descriptive aria-label text.

This section is not a timeline until verified chapter facts are available. The headings "Where it all began," "Growing together," and "Still choosing love" are editorial themes, not necessarily documented events.

### Memory gallery

The additional gallery is a separate figure grid containing real, newly integrated photographs. Each `<img>` element has loading set to lazy and meaningful alternative text.

Gallery figures do not use invented captions or names. The visible information is limited to visual descriptions. If verified details are supplied later, captions may be added with names, places, or dates, but only after consent and fact checking.

### Quote band

The quote band is a static editorial quotation. It should remain visually separate and should not be presented as an attributed statement by a person unless that attribution is factually verified.

### Loved-ones section

This section links the people who share memories to the couple's story. It contains one large candid-style image and invitation text.

The copy refers to "their" words and photographs when discussing family, friends, and loved ones. This is grammatically valid and was intentionally retained because it refers to those contributors, not necessarily the couple.

### Contribution section

The contribution section provides a prompt to submit a memory. It currently includes a placeholder email address and explicitly says that the contribution link must be configured before launch.

This placeholder must not be mistaken for a working family memory system. Before publication, replace or remove the action.

### Footer

The footer contains:

- A compact wordmark.
- A short brand sentence.
- A back-to-top link.
- A copyright line.
- The dynamically generated year.

The JavaScript updates the year. If JavaScript is unavailable, the year element will remain empty until the script runs. That is acceptable for a cosmetic footer, but a maintainer may instead insert the current static year if JavaScript removal is required.

---

## CSS Architecture

CSS is organized in document order rather than by isolated component files.

### Custom properties

The stylesheet begins with variables for:

- Ink: deep warm black.
- Paper: off-white.
- Cream: pale warm neutral.
- Gold: cinematic accent.
- Muted: subdued gray.
- Lines: translucent white borders.
- Serif: Playfair Display or Georgia.
- Sans: DM Sans or Arial.

Custom properties should be reused for consistent future edits. Avoid introducing many overlapping greens, blues, or saturated accent colors unless the visual direction has intentionally changed.

### Global reset

The reset sets `box-sizing: border-box`, removes the body margin, establishes the font, and removes text decoration from links.

New interactive elements should inherit a consistent font unless they have a specific stylistic requirement.

### Header

The header is fixed at 82 pixels on desktop and 70 pixels on mobile. It uses:

- Dark translucent background.
- Backdrop blur.
- A bottom border.
- Flexbox alignment.
- Separate desktop and mobile navigation states.

Do not make the header fully transparent on light sections because its color contrast and overlay effect must remain predictable.

### Hero

The hero uses `min-height` fallbacks for compatibility and full viewport height. It has an absolute background layer and a separate shade layer.

CSS background behavior includes:

- Cover sizing.
- Centered positioning.
- Slight scale on the desktop.
- Mobile-specific positioning.
- Separate portrait and landscape media choices.

The slight transform on the desktop hero should not be reused on an image that would be visibly distorted or clipped. It is used because the photograph itself is sufficiently large and the visual effect is subtle.

### Typography

Headings use Playfair Display with Georgia fallback. Body copy uses DM Sans with Arial fallback.

Responsive heading sizes use `clamp()` so that text scales smoothly rather than changing abruptly. Additional breakpoint overrides handle small phones.

Avoid arbitrary font sizes with fixed pixels for major headings. Use the existing fluid scale unless a known visual issue requires a targeted adjustment.

### Chapter section

The chapter grid uses a 1.25/1/1 ratio on desktop. The large card is vertically offset with a top margin, creating an editorial stagger.

The chapter photographs use fixed minimum heights rather than an aspect ratio. This provides a stable composition but should be reviewed when replacing images. Always use `background-size: cover` and appropriate `background-position` values.

### Memory gallery

The memory gallery uses a four-column grid at desktop. The cards use aspect ratios and `object-fit: cover` without stretching.

At tablet:

- The gallery becomes two columns.
- The margin is slightly reduced.

At mobile:

- The gallery becomes one column.
- Card gaps become smaller.
- The full image remains contained within each card.

The existing CSS includes special aspect-ratio rules for several mixed-orientation images. If additional images are added, assign each card an appropriate ratio only after inspecting the image dimensions and visible subject positions.

### Quote, voices, and contribution

The quote band and contribution section are intentionally dark, creating a visual alternation with the cream sections.

The loved-ones section alternates text and image placement on mobile. The image is moved below the text using `order`, preserving readability and preventing the mobile hero or section title from being pushed too far down.

### Reduced motion

The stylesheet detects `prefers-reduced-motion: reduce` and disables smooth scrolling and nearly all transition and animation durations.

Do not remove this feature. It improves usability for visitors who are sensitive to motion.

---

## JavaScript Behavior

`main.js` begins with a menu selector:

- `menuButton` is the `.menu-toggle` control.
- `nav` is `#site-nav`.
- `menuLabel` is the menu's visually hidden label text.

The closeMenu function:

1. Sets `aria-expanded` to false.
2. Sets the accessible label to "Open navigation."
3. Removes the open CSS class.
4. Sets the screen-reader label to "Open navigation."

The open action:

1. Sets `aria-expanded` to true.
2. Changes the accessible label to "Close navigation."
3. Adds `is-open`.
4. Updates the screen-reader label.

Every navigation link calls closeMenu after activation.

The document Escape handler closes the menu and restores focus to the menu button when appropriate.

The scroll function finds navigation links that begin with `#`, resolves their section targets, and identifies the most recent section whose top is above or at the header boundary. It applies `aria-current="location"` to that link.

This behavior is intentionally passive. It reads layout dimensions during scroll and is not dependent on an external library.

The footer script looks for `#year` and writes the current browser-year value.

### Safe JavaScript conventions

Future JavaScript should:

- Use `defer` or DOM-ready guards.
- Avoid global variables where practical.
- Recheck whether elements exist.
- Avoid blocking network requests.
- Avoid libraries for simple interactions.
- Preserve keyboard behavior.
- Avoid storing personal visitor data.
- Not inject HTML from untrusted forms or query parameters.

---

## Image and Asset Strategy

The project is based on real photographs supplied for the website. The implementation has avoided replacing real media with placeholders or generated imagery.

Image usage follows these principles:

- Preserve all original photographs.
- Inspect dimensions and visible content before assignment.
- Choose an existing section that is appropriate for the photograph.
- Avoid unnecessary duplication.
- Use CSS `cover` and `object-fit: cover` for cropping.
- Never stretch or warp an image.
- Set meaningful `alt` text for inline gallery images.
- Use descriptive CSS background aria-labels for decorative or promotional full-bleed sections.
- Verify portrait and landscape behavior separately.
- Avoid inventing events, names, relationships, dates, or stories.

When a photograph has a person or couple near an edge, the crop position must be adjusted to keep the faces and important foreground details visible. This can require a CSS `object-position` or `background-position` change for desktop and mobile.

Do not infer that two people are married merely because they appear together in wedding clothes. Existing event descriptions should be reviewed by the family or a content owner before publication.

---

## Complete Asset Inventory

The following 17 photographs exist in `assets/`:

### Existing website photographs

1. `them-landscape-desktop.jpeg` - 810 × 456 pixels.
   - Used for the desktop hero.

2. `them.jpeg` - 810 × 1080 pixels.
   - Used for the mobile hero and first chapter card.

3. `WhatsApp Image 2026-12-03 at 11.28.13 AM.jpeg` - 960 × 1280 pixels.
   - Used as chapter two.

4. `WhatsApp Image 2026-12-03 at 11.28.14 AM (2).jpeg` - 960 × 1280 pixels.
   - Used in the loved-ones section.

5. `WhatsApp Image 2026-12-03 at 11.28.15 AM.jpeg` - 810 × 1080 pixels.
   - Used as chapter three.

### Newly integrated gallery photographs

6. `PSX_20261207_075640.jpg.jpeg` - 4000 × 2675 pixels.
   - Integrated into the additional memory gallery.

7. `PSX_20261207_075928.jpg.jpeg` - 4000 × 2600 pixels.
   - Integrated into the additional memory gallery.

8. `PSX_20261207_080251.jpg.jpeg` - 3000 × 3802 pixels.
   - Integrated into the additional memory gallery.

9. `PSX_20261207_080541.jpg.jpeg` - 3000 × 3630 pixels.
   - Integrated into the additional memory gallery.

10. `PSX_20261207_080823.jpg.jpeg` - 3000 × 3730 pixels.
    - Integrated into the additional memory gallery.

11. `PSX_20261207_081017.jpg.jpeg` - 3000 × 3688 pixels.
    - Integrated into the additional memory gallery.

12. `PSX_20261207_081224.jpg.jpeg` - 4000 × 2702 pixels.
    - Integrated into the additional memory gallery.

13. `PSX_20261207_081357.jpg.jpeg` - 3529 × 2602 pixels.
    - Integrated into the additional memory gallery.

14. `WhatsApp Image 2026-12-03 at 11.28.13 AM (1).jpeg` - 810 × 1080 pixels.
    - Integrated into the additional memory gallery.

15. `WhatsApp Image 2026-12-03 at 11.28.14 AM (1).jpeg` - 810 × 1080 pixels.
    - Integrated into the additional memory gallery.

16. `WhatsApp Image 2026-12-03 at 11.28.15 AM (1).jpeg` - 810 × 1080 pixels.
    - Integrated into the additional memory gallery.

17. `WhatsApp Image 2026-12-03 at 11.28.15 AM (2).jpeg` - 810 × 1080 pixels.
    - Integrated into the additional memory gallery.

Any other asset added to the directory after this inventory must be included in the next maintenance update. If an image is unused, document the reason. Possible reasons include poor crop quality, duplicate composition, privacy concerns, consent not yet confirmed, low resolution, or a need for a later section that does not exist yet.

The current implementation does not intentionally leave an obvious unreferenced photograph; maintainers should run a reference check after any future deletion or move.

---

## Responsive Behavior

### Desktop

At widths above 800 pixels:

- Header navigation is shown horizontally.
- Hero content occupies the left and central area.
- The hero names use a large serif scale.
- The story grid uses two columns.
- The chapter grid uses three columns.
- The memory gallery uses four columns.
- The loved-ones section uses two columns.

Desktop layout also includes the index and note labels at the bottom of the hero.

### Tablet

At 800 pixels and below:

- Header height reduces to 70 pixels.
- The menu toggle replaces desktop navigation.
- The hero switches to the portrait photograph.
- Intro and loved-ones grids become one column.
- Chapter grids use two columns.
- Memory gallery uses two columns.
- Footer layout uses two columns.

### Mobile

At 480 pixels and below:

- Hero height is constrained to a mobile-appropriate scale.
- The names and ampersand reduce in size.
- The desktop-only text line breaks are hidden.
- Major section padding decreases.
- Chapter cards become one column.
- Memory gallery becomes one column.
- Loved-ones image becomes narrower.
- Footer details become vertical.

Mobile checks should include:

- 320 pixels wide.
- 375 pixels wide.
- 390 pixels wide.
- 414 pixels wide.
- 768 pixels wide.
- 1024 pixels wide.
- 1440 pixels wide.
- Tall and short phone orientations.

The content must not produce horizontal page overflow. Text must remain readable around the fixed header and menu. Large photographs must not force the document wider than the viewport.

---

## Navigation and Scroll Behavior

The active navigation state is based on the vertical position of section targets.

When a section passes the header boundary, its matching link receives `aria-current="location"`. CSS draws a gold underline beneath the active or hovered link.

For this to work reliably:

- Section ids must match href values exactly.
- The section should exist in the document.
- The header height should remain synchronized with `scroll-padding-top`.
- JavaScript should not target a removed link or section.

The document uses `scroll-behavior: smooth` and `scroll-padding-top: 82px`. On mobile this becomes 70 pixels to match the shorter header.

Users with reduced-motion preferences receive immediate scrolling. This is handled in CSS and does not require JavaScript changes.

---

## Typography and Brand Direction

The brand must remain:

> THE ZIMULAS

The site title must remain:

> A Journey of Love

The couple's names must remain written exactly:

- Peter Kisakye Zimula
- Shaneil Nelson Lisa Marie

Do not create alternate official names such as shortened forms in document metadata or visible headings. Editorial styling may emphasize or stack them, but the text content should not change.

The serif and sans-serif pair should be kept unless the identity is deliberately redesigned. The typography currently creates:

- An intimate publication feel.
- A formal but accessible ceremony tone.
- Strong hierarchy.
- Small, elegant labels.
- Warm, not clinical, design.

When adding text, match the existing:

- Sentence case for descriptive copy.
- Uppercase small tracking for section labels.
- Editorial italics for selected words.
- Restrained letter spacing for navigation.
- A short line length for readability.

---

## Accessibility Guidelines

Maintain the following requirements for every change:

### Document structure

- Only one `h1` should represent the page.
- Use `h2` for major sections.
- Use `h3` for cards and sub-items.
- Preserve landmarks: header, nav, main, and footer.
- Keep skip-navigation support.

### Images

- Inline photographs need descriptive alternative text.
- Decorative symbols should use `aria-hidden="true"` or be hidden with CSS.
- CSS background hero images need an aria-label if the image contributes important meaning.
- If an image becomes purely decorative, use an empty alt or adjust the CSS role rather than writing redundant copy.

### Controls

- Buttons need visible text or accessible labels.
- Icons should not be the sole label.
- Focus states should remain visible.
- Do not remove `aria-expanded`, `aria-controls`, or menu labels.
- Keep touch targets large enough on mobile.

### Contrast

- Gold accent text should not be the only indicator for critical information.
- White and cream text should remain readable over photographs.
- Gradients and overlays must be checked against different image crops.
- Muted footer text should remain sufficiently clear while still visually secondary.

### Motion

- Preserve `prefers-reduced-motion`.
- Avoid autoplay.
- Avoid flashing effects.
- Keep smooth scrolling optional.

### Keyboard

- Test the page using Tab and Shift+Tab.
- Test the mobile menu with Enter and Escape.
- Test all links and return focus.
- Confirm the skip link is visible on focus.

---

## Content and Copy Guidelines

The copy should be warm, dignified, and factual.

Do not add:

- Unverified dates.
- Unverified ceremonies or locations.
- Invented childhood or meeting stories.
- Inferred family relationships.
- Presumed wedding details.
- A timeline of events that is not supplied.
- Statements about feelings or beliefs that are not approved.
- Career or academic information that is not verified.

It is acceptable to use broad language such as:

- Shared life.
- Ordinary days.
- Defining moments.
- Quiet strength.
- Memories made along the way.
- Loved ones.
- Family and friends.

Wording referring to Peter and Shaneil should use "our" when the couple is the subject:

- Their Journey becomes **Our Journey**.
- Their Story becomes **Our Story**.
- Their Love becomes **Our Love**.
- Their Memories becomes **Our Memories**.

Do not blindly replace every use of "their." For example, "Their words and photographs" refers to family and friends and remains valid. A global word replacement would harm grammar or meaning.

All copy changes should be reviewed in both desktop and mobile layouts because added words may change wrapping, header spacing, and image area overlap.

---

## Adding a Photograph

Use this procedure for a new approved image:

1. Place the original photograph in `assets/`.
2. Record the original dimensions.
3. Inspect the image at full and thumbnail sizes.
4. Determine whether it is landscape or portrait.
5. Confirm publication consent for the people visible.
6. Decide whether it belongs in the hero, chapter grid, loved-ones section, or gallery.
7. Add an inline image or CSS reference using the exact relative path.
8. For inline images, write accurate alt text.
9. For CSS backgrounds, add or update a descriptive aria-label.
10. Set the appropriate crop position.
11. Test desktop, tablet, and mobile layouts.
12. Verify that lazy-loaded images display and that no broken paths remain.
13. Document the assignment in the maintenance record.

### Hero photographs

Hero media should communicate both people clearly. It should be sufficiently high resolution and should retain safe text space.

If replacing:

- Keep the desktop and mobile variants separate if compositions differ.
- Update both CSS selectors.
- Test at 1440 pixels and 390 pixels.
- Check whether names overlap a face or dark area.

### Chapter photographs

Chapter photographs should fit the card crop. If a person's face is near the edge, adjust `background-position`.

Use a CSS background change when the frame is intentionally clipped. Use an `<img>` with `object-fit: cover` for naturally responsive gallery cards.

### Gallery photographs

Gallery images should be added as `<figure class="memory-card"><img ...></figure>`.

Example:

```html
<figure class="memory-card">
  <img
    src="assets/example-photo.jpeg"
    alt="A couple standing together outdoors"
    loading="lazy"
  >
</figure>
```

Keep alt text concise and visual. It should identify the important content, but it should not infer names or events unless those facts are already known and approved.

---

## Adding or Editing Sections

Before adding a section:

1. Define its purpose.
2. Decide whether it fits the existing page identity.
3. Choose a short editorial heading.
4. Avoid creating a redundant block.
5. Check whether an existing section can be extended instead.
6. Add a unique, stable id.
7. Add a matching navigation link only if it improves navigation.
8. Update the scroll behavior because it automatically recognizes links in `#site-nav`.
9. Add CSS in `style.css` rather than inline attributes.
10. Test the section for keyboard and responsive behavior.

When editing existing copy:

- Preserve the exact full names.
- Preserve the brand title.
- Avoid external claims.
- Keep line breaks purposeful.
- Inspect all viewport sizes.
- Search the whole repository for duplicate old text.

When changing a section id:

1. Update the element.
2. Update every `href="#..."`.
3. Update JavaScript selectors if direct references exist.
4. Update scroll padding if header behavior changes.

---

## Contribution and Contact Configuration

The temporary link uses an address of `stories@example.com`. It must not be treated as a real account.

Before publishing, choose one of these approaches:

### Dedicated email address

Replace the placeholder:

```html
<a
  class="button button-light"
  href="mailto:approved-address@example.com?subject=A%20Journey%20of%20Love%20%E2%80%94%20My%20memory"
>
  Share your memory
</a>
```

Use a mailbox that is controlled by a trusted person or family organization. Test it from multiple devices.

### Static form service

A third-party form service may be used if there is informed consent and no paid requirement for the project. The form must:

- Explain what data is collected.
- Explain how submissions are used.
- Provide a privacy notice.
- Avoid collecting more than necessary.
- Confirm that uploaded photographs are approved.
- Validate submissions.
- Provide a clear success state.
- Provide a recovery or contact method.

### Netlify Forms or another host-native option

Only use a host-native form if the selected host supports it and the feature is documented and testable. Keep the configuration out of the public HTML when possible and never expose private administrative credentials.

### Upload location

Do not add a direct public upload endpoint without moderation, consent, privacy, and malware controls. A static page alone cannot safely operate a full media upload workflow.

The least technical and safest interim solution may be a monitored email address. Even then, instruct contributors not to send sensitive identity documents or private information unrelated to the website.

---

## Testing and Quality Assurance

Run the following checks after every implementation:

### Local loading

- Start a static server.
- Load `/`.
- Confirm HTTP status 200.
- Load the CSS and JavaScript directly.
- Verify no 404 responses appear in the Network panel.
- Check the browser Console for JavaScript errors.

### Image loading

- Scroll through the full page.
- Confirm lazy-loaded gallery images appear.
- Confirm CSS background images load.
- Confirm no broken image icons appear.
- Verify hero and chapter crops.
- Confirm no image is visibly stretched.

### Desktop

Test at minimum:

- 1280 × 800.
- 1440 × 900.
- 1920 × 1080.

Check:

- Header spacing.
- Hero text overlap.
- Two-column story layout.
- Three-column chapter layout.
- Four-column memory gallery.
- Loved-ones proportions.
- Footer columns.

### Tablet

Test at:

- 768 × 1024.
- 820 × 1180.
- 1024 × 768.

Check:

- Menu behavior.
- Hero image crop.
- Chapter grid.
- Memory gallery.
- Text wrapping.

### Mobile

Test at:

- 320 × 568.
- 375 × 667.
- 390 × 844.
- 414 × 896.

Check:

- Header does not cover content.
- Menu opens and closes.
- Names wrap cleanly.
- Buttons are usable.
- Gallery is one column.
- Page width matches viewport.
- Footer does not overflow.

### Navigation

- Test every in-page link.
- Confirm the active underline updates.
- Open and close the menu.
- Press Escape.
- Confirm focus returns to the menu button.
- Confirm the skip link works.

### Browser

Test in at least:

- Chromium or Microsoft Edge.
- Firefox.
- Safari on macOS or iOS when available.

Do not rely solely on a desktop browser resized to mobile width. Real devices expose touch, Safari, and viewport-height differences.

### Content

- Search for old "Their Journey" wording.
- Search for all full names.
- Confirm the title and brand.
- Confirm no invented event details were introduced.
- Confirm every photograph has a context-appropriate treatment.

### Wording search

Use a repository-wide search for:

```text
Their
their
Peter Kisakye Zimula
Shaneil Nelson Lisa Marie
A Journey of Love
THE ZIMULAS
```

Review each match in context. Do not replace unrelated pronouns automatically.

---

## Deployment

The project can be deployed as a static directory. Do not upload only `index.html`; the relative CSS, JavaScript, and assets must remain in the same structure.

### GitHub Pages

If deployed from a repository:

1. Commit the project root files.
2. Enable GitHub Pages in repository settings.
3. Choose the deployment source.
4. Wait for deployment.
5. Open the assigned URL.
6. Verify all asset paths.
7. Confirm no 404 or mixed-content errors.

GitHub Pages is suitable for the current project as long as the repository contains no private information and all images are approved for publication.

### Netlify

For Netlify:

1. Create or sign in to a Netlify account.
2. Add a new site from the repository or drag in the project folder.
3. Set publish directory to `journey-of-love`.
4. Leave build command blank.
5. Deploy.
6. Set a custom domain if required.
7. Configure HTTPS.
8. Test every page and image.

Do not add a build command to this project without an intentional project architecture change.

### Static IIS or Apache

On a Windows or Apache static server:

- Publish `index.html`.
- Preserve `css`, `js`, and `assets`.
- Set UTF-8 for text files.
- Configure JPEG MIME types.
- Ensure case-sensitive or Windows path behavior is consistent.
- Set HTTPS where possible.

### Cloud object storage

A static bucket or object host can serve the files, but it must:

- Publish `index.html` as the default document.
- Serve JPEG and CSS MIME types correctly.
- Preserve URL-encoded spaces in filenames.
- Support HTTPS.
- Protect private assets through an appropriate access model.

Cloud object storage is unnecessary unless the project owner already uses a dedicated hosting platform.

---

## Deployment Environment Notes

After deployment, paths should be checked again. A working relative path in a local server may fail if:

- The directory is deployed below a subfolder.
- The deployment publisher excludes `assets/`.
- Filenames contain the wrong case.
- Spaces are encoded or copied incorrectly.
- A CSS URL uses the wrong number of `../` segments.
- Images are blocked by repository size or consent rules.
- A host has a redirect or cache.

The CSS URL `../assets/example.jpeg` is correct for `css/style.css`, which is in the `css/` directory.

The HTML URL `assets/example.jpeg` is correct for `index.html`, which is in the project root.

Do not convert these to absolute Windows paths such as `D:\...`. Windows paths are unsuitable for the browser and deployed hosting.

Use forward slashes in web paths.

Example:

```css
url("../assets/PSX_20261207_075640.jpg.jpeg")
```

Example:

```html
<img src="assets/PSX_20261207_075640.jpg.jpeg" alt="...">
```

---

## Performance Considerations

The project is relatively small, but many photographs may have large original dimensions.

Recommended future optimizations:

- Create 1600-pixel or 2200-pixel Web-optimized copies for gallery display.
- Keep original masters outside the public directory if possible.
- Use JPEG quality between 80 and 90.
- Preserve enough resolution for desktop screens.
- Add lazy loading to all below-the-fold inline images.
- Avoid loading every high-resolution master automatically.
- Cache static assets through hosting headers.
- Consider WebP derivatives while retaining JPEG fallbacks.
- Compress hero copies for the target breakpoint.

Do not resize an image by only changing HTML or CSS width and height. Generate an appropriately sized asset if network transfer is a concern.

Do not remove metadata unless it has been reviewed for privacy. Location metadata and unapproved personal details may be sensitive. A suitable image export process should strip metadata and preserve appropriate copies for the family archive.

---

## Security and Privacy

The current static page does not collect account credentials or application data. This does not mean the photographs are risk-free.

Before publication:

- Confirm consent for every person depicted.
- Confirm consent from the couple.
- Confirm consent for family and friends in group photographs.
- Confirm whether a child or protected person appears.
- Check for visible addresses, license plates, IDs, documents, or private details.
- Remove or crop photographs that expose sensitive information.
- Remove location metadata from published copies.
- Set a clear policy for future submissions.
- Avoid storing original contact details in public source code.
- Never commit private email addresses, passwords, tokens, or API keys.
- Never commit a credentials file or a production form secret.

The visible email placeholder is not sensitive. A real mailbox address is personal and should be reviewed before release.

If analytics or tracking is added later, publish a corresponding privacy policy and minimize tracking.

---

## Browser Compatibility

The page uses broadly supported features:

- CSS custom properties.
- Flexbox.
- CSS Grid.
- `clamp()`.
- `svh`.
- `text-wrap: balance`.
- `backdrop-filter`.
- `prefers-reduced-motion`.
- ES6 JavaScript.

Older browsers may require:

- A fixed hero `min-height` fallback.
- A backdrop-filter fallback.
- A different font-size strategy.
- Polyfills for old JavaScript environments.

The project does not add polyfills because modern browser support is assumed. If a specific older browser is required, test and add only the needed fallback rather than installing a general framework.

---

## Troubleshooting

### Page does not appear

- Confirm the server is running.
- Confirm the terminal is in the project directory.
- Confirm the address uses port 4173.
- Try `http://localhost:4173/`.
- Check a firewall or proxy.

### Styles do not load

- Confirm `css/style.css` exists.
- Confirm `index.html` references `css/style.css`.
- Check browser Network failures.
- Confirm the server is publishing the project root.

### JavaScript does not work

- Confirm `js/main.js` exists.
- Confirm `index.html` uses `<script src="js/main.js" defer>`.
- Open the browser Console.
- Confirm there are no syntax errors.
- Confirm element ids and classes match.

### Image is missing

- Confirm the exact file name.
- Verify the case of the filename.
- Replace spaces or parentheses only if the HTML/CSS also changes.
- Confirm the file is under `assets/`.
- Confirm it is a supported image format.
- Check browser Network status.

### Image is cropped incorrectly

- Confirm the actual dimension and orientation.
- Change `background-position` for CSS backgrounds.
- Change `object-position` for inline gallery images.
- Test at both desktop and mobile widths.
- Confirm an important face or feature is in the safe area.

### Navigation menu does not open

- Confirm `.menu-toggle` exists.
- Confirm `#site-nav` exists.
- Confirm CSS defines `.site-nav.is-open`.
- Confirm JavaScript loaded.
- Confirm no CSP or script blocker prevented execution.

### Active navigation is wrong

- Confirm section ids match href values.
- Confirm ids are not duplicated.
- Confirm the header height matches CSS.
- Review `scroll-padding-top`.
- Reload after a layout change.

### Page is horizontally overflowing

- Identify the element wider than the viewport.
- Check fixed widths and large min-width values.
- Inspect chapter grids and gallery grids.
- Verify long names and URLs.
- Check footer and navigation at 320 pixels.

---

## Known Limitations

The current project has several deliberate limitations:

- The page has no real content-management interface.
- The contribution mailto link is only a placeholder.
- The section copy is broad and not a verified timeline.
- There is no image moderation workflow.
- There is no CMS preview or approval pipeline.
- External font availability depends on Google Fonts.
- The static host has no server-side form handling.
- The JavaScript does not persist menu or theme state.
- The footer year is cosmetic.
- The project has no automated test suite.
- The project has no image optimization build step.
- The README records the asset dimensions but not personal consent records.

These limitations are not bugs if they are documented. They become launch risks only if the family assumes them to be completed features.

---

## Maintenance Procedure

For a clean maintenance cycle:

1. Create a dated backup of the project.
2. Create a branch or copy for content changes.
3. Read this README and the current HTML.
4. Inspect the asset being changed.
5. Confirm the change is approved.
6. Edit only the relevant files.
7. Run a repository-wide text search.
8. Run a link and image check.
9. Run desktop and mobile viewport checks.
10. Review browser Console output.
11. Update this README if structure or assets change.
12. Commit with a descriptive message.
13. Deploy and re-run the checks on the live URL.

Keep a simple inventory of approved photographs outside or inside the project. A maintainer should know:

- Which images are approved.
- Who approved them.
- Whether children are depicted.
- Whether location information is sensitive.
- Which image sizes are public copies.
- Which images are original masters.

Do not publish a photograph solely because it exists in `assets/`.

---

## Release Checklist

Before a public release:

- [ ] Website title remains `A Journey of Love`.
- [ ] Brand remains `THE ZIMULAS`.
- [ ] Both names retain exact spelling.
- [ ] Copy changes to "Our" are correct.
- [ ] Unrelated uses of "their" remain grammatically appropriate.
- [ ] All approved photographs are integrated.
- [ ] No real photograph was replaced with generated or stock imagery.
- [ ] Hero and chapter crops are tested.
- [ ] Mobile menu works.
- [ ] Escape key behavior works.
- [ ] Active navigation works.
- [ ] Skip link works.
- [ ] No broken image paths exist.
- [ ] No 404 resources remain.
- [ ] Placeholder email address is replaced or removed.
- [ ] Consent is confirmed.
- [ ] Sensitive metadata is removed.
- [ ] Desktop layout is checked.
- [ ] Tablet layout is checked.
- [ ] Mobile layout is checked.
- [ ] 320-pixel viewport has no overflow.
- [ ] Browser Console has no errors.
- [ ] Reduced-motion mode is respected.
- [ ] README asset inventory is current.
- [ ] Live URL is documented.
- [ ] Custom domain and HTTPS are configured if applicable.

---

## Developer Workflow Examples

### Change "Their Journey" to "Our Journey"

Search in `index.html`:

```html
<a href="#moments">Their Journey</a>
```

Replace only the visible text:

```html
<a href="#moments">Our Journey</a>
```

Search again for other uses of the couple's journey. Do not alter "their" in a sentence that refers to loved ones.

### Change the hero image

Edit `css/style.css`:

```css
.hero-image {
  background-image:
    linear-gradient(...),
    url("../assets/new-approved-hero.jpeg");
  background-position: center 42%;
}
```

Then update the mobile selector if needed:

```css
@media (max-width: 800px) {
  .hero-image {
    background-image:
      linear-gradient(...),
      url("../assets/new-approved-mobile.jpeg");
    background-position: center 34%;
  }
}
```

Test the image against text, names, and overlay contrast.

### Add a gallery card

Add before the closing `.memory-gallery` element:

```html
<figure class="memory-card">
  <img
    src="assets/new-photo.jpeg"
    alt="A couple standing outdoors with family members"
    loading="lazy"
  >
</figure>
```

Do not add the file until consent and the crop are approved.

### Add a navigation item

Add the link inside `#site-nav`:

```html
<a href="#new-section">New Section</a>
```

Add the matching section:

```html
<section class="section-pad" id="new-section">
  <!-- Approved content -->
</section>
```

The scroll script will discover links beginning with `#`; no separate JavaScript array is required.

---

## Change Log Guidance

When a maintenance change is made, add a dated entry to a private or project change log. If no formal change log exists, a `CHANGELOG.md` may be added, but it should not duplicate the README.

Recommended fields:

- Date.
- Editor or maintainer.
- Files changed.
- Assets added or removed.
- Copy wording changed.
- Consent or approval reference.
- Desktop and mobile test result.
- Deployment URL.
- Rollback location.

Use a changelog for important releases but avoid putting private contact or medical information into Git history.

---

## License and Rights

The personal photographs, names, and content belong to the people depicted or their authorized representatives. Their inclusion in source control or a public repository does not grant a public license.

Before redistribution or redeployment:

- Obtain or confirm publication rights.
- Confirm third-party copyright is not involved.
- Confirm family consent.
- Confirm venue or photographer restrictions.
- Confirm any commissioned photography licensing terms.

Fonts are loaded through Google Fonts and remain subject to their licenses and provider terms. Do not copy proprietary fonts into the repository unless their license permits it.

The source implementation may be maintained as project code, but personal media should be treated as private and sensitive unless the owners have explicitly approved public publication.

---

## Quick Reference

### Start server

```powershell
python -m http.server 4173
```

### Open locally

```text
http://127.0.0.1:4173/
```

### Main files

```text
index.html
css/style.css
js/main.js
assets/
```

### Identity

```text
Title: A Journey of Love
Brand: THE ZIMULAS
Peter: Peter Kisakye Zimula
Shaneil: Shaneil Nelson Lisa Marie
```

### Core design rule

Keep the website cinematic, warm, personal, responsive, factual, accessible, and free of invented content.

### Core implementation rule

Do not replace real photographs with generated images. Do not introduce frameworks or paid services without an explicit architectural decision.

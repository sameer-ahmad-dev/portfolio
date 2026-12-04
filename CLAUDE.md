# Sameer Ahmad — Portfolio Site

Personal portfolio for **Sameer Ahmad**, an Odoo developer and AI engineer. It's a static site with no build step and no framework, served from GitHub (`git@github.com:sameer-ahmad-dev/portfolio.git`, branch `main`).

## Files

| File | What's in it |
|---|---|
| `index.html` | The whole page, one file. Sections in order: `#hero`, `#about`, `#services`, `#implementations` (client case cards), `#integrations` (10 integration cards), `#process` (How I Work), `#experience`, `#activity` (GitHub analytics), `#education`, `#skills`, `#projects`, `#testimonials`, `#faq`, `#contact` |
| `styles.css` | All styles. Old tokens live on `:root` at the top. The live palette is set by the `CORPORATE REFINEMENT` block near the end (light `:root` + `html.theme-dark`); later component blocks (logo, gallery buttons, WhatsApp card, heading swoosh) are appended after it |
| `script.js` | All JS inside one `DOMContentLoaded` handler, split into `// ====` banner-commented blocks |
| `project-images/*.svg` | Thumbnails for project gallery cards |
| `Professional (250 x 100 px) (40 x 40 px) (Logo).png` | The user's Developers Pro logo: the source of the palette, the `</>` tiles and the swoosh arrow |
| `profile.png`, `Sameer_Ahmad.pdf` | Hero photo and the downloadable CV (linked from the hero download button, so update `index.html` if it is renamed) |
| `.claude/skills/web-design*` | Project design skills (UI, UX, 3D, performance). Load the relevant one for design work |

## Conventions

- **Colours:** use the CSS variables (`--accent-cyan`, `--accent-blue`, `--accent-purple`, `--accent-gold`, `--accent-green`, `--gradient-accent`, `--gradient-card`, `--border`, `--text-*`). Don't hardcode hex values. Where you need a tint, use `color-mix(in srgb, var(--accent-cyan) 20%, transparent)`, which makes both themes work automatically.
- **Logo:** the navbar and footer use an inline SVG `.brand-mark`: two slanted tiles (purple with `<`, ink with `>`), taken from the user's Developers Pro logo, next to "Sameer Ahmad" and an "Odoo ERP & AI Engineer" line. The tiles use theme tokens, so they work in both themes, and the favicon is the same mark on charcoal. On hover the tiles move apart slightly. Don't bring back the old "SA" box.
- **Corner radius:** `--radius-xl` is 20px. Don't set it to 999px for pills, because `.modal-content` uses it and turns into an oval. Give pills their own `border-radius: 999px`.
- **Fonts:** Inter for UI/body, JetBrains Mono for labels and numbers. No third font.
- **Icons:** Font Awesome 6.5.1 only.
- **Scroll reveal:** add `data-aos="fade-up|fade-down|fade-left|fade-right"` plus optional `data-aos-delay="ms"`. A custom IntersectionObserver in `script.js` adds `.aos-animate`. This is not the AOS library.
- **Design direction: clean corporate.** The user chose this over the earlier flashy look. The particle background, cursor glow, typewriter, floating hero badges, 3D tilt, magnetic buttons and hero parallax were removed on purpose, so don't bring them back. The animated cat on the WhatsApp button was restored at the user's request: keep it. The button also has a red `1` badge, a pulse ring and a greeting card (`#waCard`) that slides in after 4s saying what the button is for; dismissing it (×, Esc, clicking or dragging the button) hides card, badge and ring for the session (`sessionStorage.waCardSeen`). The `CORPORATE REFINEMENT` block at the very end of `styles.css` overrides the palette, flattens cards and removes glows. The palette is **black, purple and white**, taken from the user's **Developers Pro logo** (`Professional (250 x 100 px) (40 x 40 px) (Logo).png`), whose purple is `#ab4be6`. Lime was tried and then dropped at the user's request. There are **two themes**:
  - **Light is the default** (the `:root` tokens in the CORPORATE REFINEMENT block): white surfaces and charcoal text. Buttons, dots and the logo tile are brand purple `#9b3fd6` with white text (`--on-accent`). Accent text, icons and chart marks use deep purple `#8a3ad0` (`--accent-cyan`). `.gradient-text` in section titles renders as purple words with the logo's lime `#9cff1e` swoosh arrow underneath (`--brand-lime`; `::after` is the stretching curve, `::before` the fixed hook and arrowhead). Lime is used only for that swoosh.
  - **Dark** is `html.theme-dark`: charcoal/black surfaces, and accent text in bright violet `#b07cff`. The sun/moon `#themeToggle` switches it, and the choice is saved in `localStorage.theme`. A small inline script in `<head>` applies it before paint.
  - Keep the purple **deep and blue-leaning**. A pale or pink-leaning purple read as pink, and the user rejected it.
  - Use `color-mix(in srgb, var(--text-primary) N%, transparent)` for faint tints, never `rgba(255,255,255,…)`. Check every change in **both** themes.
  - The old green theme (`body.green-theme`) is retired, but its CSS is still in the file as dead code.
  The token names are historical, so don't read them as colours (`--accent-cyan` is purple, `--accent-lime` is the purple fill). The user rejected navy/electric-blue as looking AI-generated, and a lime-led palette. Keep the CORPORATE REFINEMENT block's tokens authoritative.
- **Motion layer:** the "MOTION LAYER" block in `script.js` and `styles.css` now provides only:
  - the scroll progress bar
  - word-by-word `.section-title` reveals (titles are split into `.reveal-word` spans at runtime). The word holding `.gradient-text` gets extra padding (`.reveal-word:has(.gradient-text)`) so its overflow clip doesn't cut the swoosh
  - button click ripples
- **Motion rules:**
  - Every new animation must be disabled under `@media (prefers-reduced-motion: reduce)`.
  - Mouse-only effects are gated on `(hover: hover) and (pointer: fine)`.
  - Don't put `transition` on a `[data-aos]` rule, because it overrides component hover transitions. The blur-in is a keyframe animation on `.aos-animate` for this reason.
- **Services grid:** 3 columns. Keep the card count a multiple of 3 (currently 9) and number the cards `01`–`09`.
- **Project gallery:** "View Details" and the filter buttons are 10px-corner solid purple buttons with white text, like the rest of the site. The hero stat shows **50+ Custom Modules & Apps** (the user's number).
- **Navbar:** 8 links (About, Services, Clients, Integrations, Experience, Projects, Reviews, Contact). Links tighten at ≤1440px and switch to the slide-in hamburger menu at ≤1200px, so check that the bar still fits on one line at 1280px if you add a link.
- **Skills grid:** 2 columns. Keep an even number of categories (currently 6).
- **Integrations:** only list integrations the user has actually built. The current 10 come from the site and CV: PRA, FBR, SRB, Flooss, Xero, Pipedrive, Legend Life, OpenAI, medical service providers, and custom REST/XML-RPC/webhooks.

## GitHub analytics section (`#activity`)

- Layout is one `.dash` panel: toolbar (account + year tabs), KPI strip, heatmap, monthly column chart (SVG, drawn at its real on-screen width), weekday horizontal bars (HTML), and a facts row. Keep the element IDs (`gh*`), because the live-data JS writes into them.
- Charts follow the dataviz rules: a single hue, thin columns with 4px rounded tops, hairline grid, one direct label on the peak, tooltips on hover. No rainbow or radial charts.

- The data comes live from `https://github-contributions-api.jogruber.de/v4/sameer-ahmad-dev?y=YEAR` and `https://api.github.com/users/sameer-ahmad-dev`. It lazy-loads when the section scrolls into view.
- The user's GitHub account is `sameer-ahmad-dev` (renamed from `sameer-hsxtech`, which no longer works). Every GitHub link and the stats use it.

## Contact details (verified correct)

- Phone: **+92 317 6709372**, i.e. `tel:+923176709372`. An earlier bug dropped the "3".
- Email: `sameerahmad.92824@gmail.com`
- WhatsApp: `https://wa.me/message/H4UKWVXBAG67L1`

## Real clients (Reviews section)

Cards with the class `testimonial-verified` are real clients. **The user supplied the facts, but Claude wrote the quote text.** Each client should approve their wording.

| Client | Contact | Location | Work |
|---|---|---|---|
| The Nest Furnishings | Corrine Sbaske (owner) | USA | Website, Odoo implementation, SEO |
| Turfology | Tim | USA | Odoo implementation |
| Cosmetic Labs Canada | Tyler (name unconfirmed; the user typed "tyle") | Canada | Odoo implementation |
| Nexus Net (internet service provider) | Christopher Wambura | **East Africa**, not South Africa (shown with a 🌍 globe) | Odoo for ISP operations |
| ACL Exports | via TechCog (partner agency) | Saudi Arabia | Odoo |
| Home Choice (manufacturing) | Aladdin | USA | Odoo, manufacturing |
| MYM Store | Abdul Razzaq | Sri Lanka | Odoo 12 → 18 migration |

The client names and countries also appear in the `#implementations` case cards, the `.trusted-by` strip (country pills and a scrolling list of names) and in the hero's `.hero-reach` flag line. **Keep all four places in sync** when adding or changing a client.

The older, unverified review cards (Ahmed Khan / TradeFlow, Muhammad Hassan, Fatima Ali, and others) look like placeholders. The user hasn't yet decided whether to remove them. Don't present them as real.

## Checking changes visually

Headless Chrome is at `/usr/bin/google-chrome`. The preloader and scroll reveals make a plain screenshot come out blank, so render a scratch copy of the page instead:
- Rewrite `styles.css`/`script.js` to absolute `file://` paths.
- Inject `<style>[data-aos]{opacity:1!important;transform:none!important}#preloader{display:none!important}</style>`.
- Optionally hide the sections you aren't checking.

Then run `google-chrome --headless=new --no-sandbox --hide-scrollbars --window-size=1440,1400 --virtual-time-budget=15000 --screenshot=out.png file:///path/copy.html`. Animations are often caught mid-way under virtual time, which is expected. After editing JS, run `node --check script.js`.

## Git

- **Commit messages: one line only, no body, and no `Co-Authored-By` / Claude signature.** Use a prefix such as `[ADD]`, `[FIX]`, `[IMP]` or `[UPD]`.
- The user commits and pushes directly to `main`, and wants changes pushed when asked.
- Don't commit `.claude/` or `.idea/`.

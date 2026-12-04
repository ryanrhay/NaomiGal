# Naomi Gal — heARTist · Design System

> *"The whole world was created for them."*
> Every page, every portrait, every pixel here exists to remember one person at a time.

---

## 1. Who this is for

**Naomi Gal** ([@naomiygal](https://instagram.com/naomiygal) · [pennedbynaomigal.com](https://pennedbynaomigal.com)) is a Toronto-based Canadian artist and human-rights advocate. A haredi stay-at-home mother of six and granddaughter of four Holocaust survivors, she began drawing on the 100th day of the October 7, 2023 hostage crisis. Using only markers and paper, she has produced **thousands of hand-drawn portraits** of the victims and hostages, **individual 10-page illustrated booklets** for each person (each ending in a blank *"reunion page"*), and a **four-volume, 2,000+ page collection**. She speaks at schools, synagogues, churches and coffee shops, and exhibits internationally (Herzliya, Barcelona, Buenos Aires).

She calls herself a **"heARTist"** — art fused with activism. Her work is unpolished by design: raw, fast, human, made to fight forgetting.

**This design system exists to keep everything she touches feeling hand-made, personal, and reverent** — never corporate, never slick, never cold.

### Sources used to build this system
- `uploads/Naomi LOGO - Digitalized.svg` — the official hand-lettered wordmark (her IG handle `@naomiygal`), copied to `assets/naomi-logo.svg`.
- Helvetica font family (Light / Regular / Bold / Oblique / BoldOblique / Compressed / Rounded Bold), copied to `fonts/`.
- The biographical brief supplied by the client (see project intro).
- Public knowledge of her website **pennedbynaomigal.com** and Instagram **@naomiygal** for product/IA understanding. *(No private files or repo were provided — UI kit is a faithful reconstruction of the public artist-site pattern, not a code import. Flag for the client: if you can share the live theme or Figma, the UI kit can be made pixel-exact.)*

---

## 2. CONTENT FUNDAMENTALS

The writing is the soul of the brand. Get this wrong and everything feels like a charity flyer.

**Voice: a narrator, not a marketer.** Naomi describes herself as *the narrator* of the tragedy. Copy tells one human story at a time, in the **present tense**, as if the person is still here. *"Tsachi loves to cook for everyone. His grandchildren wait for his Friday soup."* Present tense is an act of hope — it refuses the past.

**Person & address.** Stories are told in **third person about the subject** ("she," "he," their name — use the **first name**, always, it's intimate). Direct calls to the reader use a soft **"you"** — *"You can hold his story."* Naomi rarely centers herself; when she does it's quiet and first-person *"I"* ("I drew this at 3am on Israeli hours").

**Casing.** Sentence case for body and most headings — it reads human, not shouty. **ALL-CAPS condensed display** is reserved for the protest/poster voice: `BRING THEM HOME`, `DAY 600`. Never title-case marketing headlines (no "Discover Our Collection").

**Tone is tender, urgent, and unflinching — but never exploitative.** It holds grief and a stubborn humor together (she came from stand-up comedy). It is specific, never abstract: a first paycheck, a tattoo, a soup recipe — small true details, not statistics. When numbers appear they serve memory (*"Day 600"*, *"one of 251"*), never vanity metrics.

**Recurring phrases / motifs** (use as real copy, don't overuse):
- *"The reunion page"* — the blank final page kept for a homecoming photo.
- *"Pages waiting to be filled in living color"* — grief drawn in black, reunion in color.
- *"The whole world was created for them"* (Talmud) — the framing belief.
- *"Bring them home."* · *"Drawn so we don't forget."* · *"heARTist."*
- *"Of blessed memory"* (ז״ל) after the names of those killed.

**Emoji:** effectively never in product UI or formal copy. A single 🎗️ (yellow ribbon) or ❤️ may appear in social captions only. No emoji cards, no decorative emoji rows.

**Quotation marks — almost never.** This is **her** site. When Naomi speaks (the lede, captions, intros), it's direct first person without inverted commas — italics carry the voice. Quotes turn the speaker into a distant subject. Use quotes only for *other people's* words — a family member's line, a press blurb. Italic + present tense **is** the story voice; quotation marks on top are visual noise.

**Do / Don't**
- ✅ *"Bipin came from Nepal to learn farming. He sheltered eight friends in a bomb shelter. He is 23."*
- ❌ *"Discover the inspiring story of a brave hero in our gallery!"*
- ✅ *"Day 600. Still waiting."*
- ❌ *"It's been 600 days! 😢 Don't forget to share & subscribe."*

---

## 3. VISUAL FOUNDATIONS

The brand is **black marker on sketch paper, set in Helvetica.** One quiet accent. That's it. The restraint is the point — the art is the color.

**Color.** Monochrome ink-on-paper core: `--ink #14110f` (never pure black — it's a marker, slightly warm) on warm paper `--paper #f7f2e9`. A full graphite gray scale handles hierarchy. The brand carries **two marker colors in her hand**: the everyday **black**, and the **primary brand color `--marker-red #c8362b`** — the red pen she uses to underline a name, a section title, a CTA. **Red is Naomi's color.** A separate **civic accent: `--ribbon #f2b705`** (the "Bring Them Home" hostage ribbon) is **scoped to hostage-related surfaces only** — the day-counter strip, the still-held status, hostage-section CTAs. Don't paint the rest of the site yellow. Two narrow-purpose meaning colors exist but are rare: `--memory #7a1f1f` (deep oxblood, loss / "of blessed memory") and `--hope #2f5d50` (muted green, reunion / "living color"). Imagery is overwhelmingly **black-and-white marker line work**; full color signals *reunion / homecoming* and should feel like an event when it appears.

**Type.** Helvetica across the board — the neutral, honest, news-and-document voice that lets the hand-drawn art shout. Three roles: **Helvetica Compressed** for big ALL-CAPS display/poster headlines; **Helvetica Now (Regular/Light/Bold)** for everything editorial — and **italic Helvetica** is the *story voice*; **Helvetica Rounded Bold** only for merch/sticker friendliness. The **Naomi Hand** font (her real handwriting, digitized) is precious — **reserved for special titles only** (a section title like *"the reunion page"*, a signed-off "— Naomi", an exhibition opener). Never use it for body, captions, page numbers, arrows or general "hand-made-feeling" UI — that overuse cheapens her signature. **Naomi Hand is a single weight — always set `font-weight: 400` explicitly so headings don't fake-bolden it.** Tracking is tight on display (-0.02em), very tight on Naomi Hand (-0.05 to -0.06em), wide on uppercase eyebrows.

**Backgrounds.** Paper, not gradients. Surfaces read like sheets of warm sketch paper, occasionally with a faint torn/deckled edge or a hint of paper grain. **No bluish-purple gradients, ever.** Full-bleed imagery is used for a single portrait or a wall of portraits (the "puzzle" of faces). Whitespace (paper space) is generous and intentional — a portrait needs air.

**Texture & motif.** Torn paper edges, a strip of "tape," a marker underline/scribble-circle for emphasis, the blank "reunion page" framed by a hairline, a wall/grid of small portraits. These come from her real artifacts — booklets, stickers, taped sketches.

**Borders.** Two kinds: a quiet hairline `--line #ddd2bf` for structure, and a **deliberate hand-drawn marker rule** (`--ink`, ~2px, occasionally slightly irregular) for emphasis — like she underlined it.

**Corner radii.** A soft, modern, proportional scale — one geometric step of ~1.6×. The site is paper-warm but not sharp-edged: buttons and inputs use `--radius-sm` (10px), small cards (portraits, reels) `--radius-md` (14px), product cards and forms `--radius-lg` (20px), modals and large panels `--radius-xl` (28px); chips and tags `--radius-xs` (6px). Reserve `--radius-none` (0px) for the genuinely hand-made — torn-paper edges and strips of tape — and `--radius-full` for avatar dots and the ribbon. Nesting rule: an inner corner = outer radius − the gap between them, so concentric elements stay optically parallel.

**Cards.** A card is *a sheet resting on the table*: paper or white fill, hairline border or none, and a soft low shadow (`--shadow-sheet`). On hover it **lifts** slightly (`--shadow-lift`) and rises 2px. Avoid heavy borders + colored left-accent-bar cliché.

**Shadows.** Soft, warm, low. `--shadow-sheet` at rest, `--shadow-lift` on raise, `--shadow-press` (inset) for pressed buttons. Never neon glows.

**Motion.** Restrained and gentle. Fades and short rises (180–260ms, `cubic-bezier(.2,.6,.2,1)` — an ease-out, no bounce). The signature flourish, used *once* per page max: a marker line **drawing itself in** (SVG stroke-dashoffset) or a portrait fading up. Reduced-motion shows final states. Nothing loops forever — this is a place of reflection.

**Hover / press states.**
- Links: ink → `--marker-red`, with a marker-red underline that grows in (the site's signature emphasis).
- Primary button (red, `--marker-red` fill): the site's main CTA ("Commission a portrait", "See the work"); on hover it rises 2px + brightens + casts a soft red shadow, press uses `--shadow-press` + 1px down. Ink and ghost buttons are the quiet alternates; yellow is the hostage-scoped CTA.
- Yellow button: hover darkens to `--ribbon-ink`; press inset.
- Cards: rise 2px + `--shadow-lift`.
- Portrait tiles: subtle desaturate→ink-darken, name caption fades in.

**Transparency / blur.** Used sparingly: a paper-tinted sticky header (`backdrop-filter: blur(8px)` over `--paper` at ~85%), and a dim scrim behind modals. No glassmorphism as decoration.

**Layout rules.** Editorial, generous, single strong column for stories (~64ch measure). Fixed elements: a slim paper top bar, an always-available **"Bring Them Home — Day N"** strip, and a persistent donate/share affordance. Grids of portraits use consistent gutters and never crop a face badly.

---

## 4. ICONOGRAPHY

**Naomi's brand is anti-icon by nature** — meaning lives in the drawings, not in a pictographic system. So iconography is deliberately **minimal, thin, and quiet**, present only for wayfinding and never competing with the art.

- **No bespoke icon font or sprite was provided.** For UI affordances (menu, cart, search, social, arrows, share, close) this system uses **[Lucide](https://lucide.dev)** via CDN — thin, rounded-cap, single-weight strokes that sit comfortably next to Helvetica and don't fight the hand-drawn work. *Substitution flag: Lucide is a stand-in; if the live site uses a specific set, swap the CDN link in `assets`/kit `<head>`.* Stroke width 1.75px, color `--ink`/`--graphite`.
- **The real "icons" of the brand are artwork:** the `@naomiygal` hand-lettered wordmark (`assets/naomi-logo.svg`), the 🎗️ yellow ribbon (rendered as a small drawn/SVG mark or the `--ribbon` dot — not the emoji in formal UI), and the marker portrait itself.
- **Emoji:** not used as UI icons. Allowed only in social captions (🎗️ ❤️ 🕊️), never in the product.
- **Unicode marks:** the Hebrew *ז״ל* ("of blessed memory") after names of the fallen; a simple `·` or `—` as separators; `@` echoing the logo.
- **Logos & assets** in `assets/`: `naomi-logo.svg` (wordmark, works in black or `filter:invert(1)` for dark).

When in doubt: **fewer icons, more air, let a portrait carry the meaning.**

---

## 5. Index — what's in this folder

| Path | What it is |
|---|---|
| `README.md` | This file — context, content & visual foundations, iconography. |
| `colors_and_type.css` | All design tokens (color, type, spacing, radii, shadows) + semantic classes. |
| `tokens.json` | The tokens themselves (color, type, type scale, spacing, radii, shadows), edited on the Design System page. `tokens.css` is compiled from it, and `colors_and_type.css` imports both `tokens.css` and `components/bundle.css`. |
| `components/` | Component cards (Button, TopBar, CommissionForm, LinksAndTags, PortraitTile, Logo), each a live `preview.html` with a `README.md` of guidelines; `bundle.css` holds the rest of the `.ng-*` classes; `Cover/` is the system's cover. |
| `assets/notes/SKILL.from-standalone.md` | Agent-Skill manifest so this system can be used in Claude Code. |
| `fonts/` | Helvetica family (Light/Regular/Bold/obliques/Compressed/Rounded) + **Naomi Hand** (her real handwriting, digitized — title-only). |
| `assets/` | `naomi-logo.svg` (hand-lettered wordmark) + brand marks. |
| `preview/` | Design-system cards (color, type, spacing, components) shown in the Design System tab. |
| `ui_kits/website/` | Faithful reconstruction of the **pennedbynaomigal.com** artist + advocacy site: home, portrait gallery, a person's story / "reunion page", shop, speaking. See its own README. |

### Caveats / open questions for the client
- **Accent color:** I chose the hostage-movement **ribbon yellow** as the single accent. If your live brand uses a different accent, tell me and I'll re-token everywhere.
- **Fonts:** "Helvetica" files were provided and are used directly. If you intend to ship on the web, confirm licensing or I'll map to a licensed equivalent.
- **No website code/Figma was provided** — the UI kit reconstructs the public artist-site pattern. Share the live theme or a Figma and I'll make it exact.

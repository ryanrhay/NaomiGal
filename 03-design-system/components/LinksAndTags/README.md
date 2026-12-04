# LinksAndTags

The small inline marks: the marker link, the status tags, the compact day strip and the memorial label.

- **Marker link** — bold `ink` text over a 3px `marker-red` underline: the site's signature emphasis.
- **Status tags** — a `radius-full` pill on `white` with a `line` hairline, an 8px dot and the word. Still held: `ribbon` dot, `ink` word. Home: `hope`. ז״ל: `memory`. The word is always there: status is never colour alone.
- **Compact day strip** — an `ink` pill on `radius-sm`, a `ribbon` dot, **DAY N**, "Still waiting. Still drawing." and a `ribbon` link.
- **Memorial label** — white on `memory`, `radius-xs`: "ז״ל · of blessed memory", after the names of those killed.

The consumer provides the words, the status and the day count. In the website kit: `StatusTag` and `STATUS` in `ui_kits/website/primitives.jsx`; the underline that draws itself in is `ScribbleUnderline` there.

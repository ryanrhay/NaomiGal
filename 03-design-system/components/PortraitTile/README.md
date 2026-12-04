# PortraitTile

One person's card: the marker portrait on `paper-2` with a status tag and a 5px status strip, then the first name, age and one line of meta.

- **Card** — `white`, a `line` hairline, `radius-md` (14px), `shadow-sheet`. On hover a card rises 2px to `shadow-lift`; a portrait desaturates towards ink and its name caption fades in.
- **Status drives colour, same tile** — still held: `ribbon` with `ink` text; home: `hope`; of blessed memory: `memory`, both with white text. The tag always carries its word or number: HELD · 612, HOME · 505, ז״ל.
- **Text** — the first name and age in bold 16px `ink` ("Omer, 22"); the meta line in 12px `graphite` ("Tel Aviv · home").
- Never crop a face badly. The line figure in the preview stands in for Naomi's marker drawing.

The consumer provides the drawing, first name, age, place and status. In the website kit: `Portrait` in `ui_kits/website/primitives.jsx`.

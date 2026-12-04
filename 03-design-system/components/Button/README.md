# Button

Buttons are bold Helvetica on soft `radius-sm` (10px) corners: red for the main call to action, ink and ghost as the quiet alternates, ribbon yellow only for hostage actions.

- **Red** — `marker-red` fill, white label (5.2:1): the site's main CTA, such as "Commission a portrait" or "See the work". On hover it rises 2px, brightens a little and casts a soft red shadow; pressed, it sinks 1px with `shadow-press`.
- **Ink** — `ink` fill, `paper` label, and **ghost** — transparent with a 1.5px `ink` border: the quiet alternates.
- **Yellow** — `ribbon` fill, `ink` label: hostage-scoped actions only ("Bring them home"). Hover darkens to `ribbon-ink`; press is inset.
- **Quiet** — a text button in `graphite`, for a skip ("Skip →").
- Labels are 15px bold, sentence case, padded 13px × 24px.

The consumer provides the label and the variant. No component is bundled: copy the markup and the `.btn` rules from the preview. In the website kit it is `Button` in `ui_kits/website/primitives.jsx`, with `kind` set to `ink`, `yellow`, `red`, `ghost` or `quiet`.

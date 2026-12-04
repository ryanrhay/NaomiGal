# TopBar

The sticky dark navigation bar, with the always-on hostage day strip beneath it.

- **Bar** — near-black glass (`rgba(20,20,20,.92)` behind a 10px backdrop blur) with a faint paper hairline under it. The wordmark sits on the left, inverted to white (`filter: invert(1)`). Nav links are bold 14.5px in a translucent paper (`rgba(247,242,233,.62)`); the active link turns `paper` with a 3px `marker-red` underline. Then a red Commission button (`radius-sm`) and the EN/ES toggle, where the current language is an `ink` label on a `paper` chip.
- **Day strip** — an `ink` band, centred, 12.5px in `paper`: the ribbon mark in `ribbon`, **DAY N** in bold, "Still waiting. Still drawing.", and a bold "Bring them home" link in `ribbon`.
- Keep the strip on every page. Yellow stays scoped to it and to the other hostage surfaces.

The consumer provides the nav items, the active route, the day count and the language state. In the website kit: `TopBar` and `DayStrip` in `ui_kits/website/chrome.jsx`.

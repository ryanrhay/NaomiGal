# Logo

The @naomiygal hand-lettered wordmark, `assets/naomi-logo.svg`: black ink on paper, inverted to white on `ink`.

- It is a single ink, black (#000000). Set as an `<img>` it cannot take a CSS colour, so on dark grounds invert it with `filter: invert(1)` instead of recolouring it.
- Use it as drawn: never redraw, re-letter or recolour it.
- On the dark top bar it appears inverted (see TopBar).
- The same mark is Naomi's signature in body copy, set slightly tilted.

The consumer provides the height and whether to invert. In the website kit: `Logo` (`height`, `invert`) and `Signature` in `ui_kits/website/primitives.jsx`.

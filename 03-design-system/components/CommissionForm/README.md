# CommissionForm

The commission form: ask Naomi to draw someone, choose a delivery tier, then pay through PayPal or email her directly.

- **Sheet** — borderless `white` on `radius-lg` (20px) with a soft shadow. Depth comes from fills and shadow, never outlines.
- **Head** — a `marker-red` eyebrow, a bold 24px title, an italic line in Naomi's first person without quotation marks ("One small true detail is enough. I'll start tonight."), and the total on the right in the display face.
- **Fields** — filled `paper-2`, `radius-sm`, no border, labels in uppercase `graphite`. Focus turns the field `white` with a 1.5px `ink` ring and a soft ribbon halo. The filled field barely separates from the white sheet (1.1:1), so keep a label above every field.
- **Delivery tiers** — filled tiles; the selected one lifts onto `white` with a shadow and its price turns `marker-red`. Radio accents are `marker-red`.
- **Foot** — PayPal's own button in its official yellow (#ffc439) with its logo (`assets/paypal-logo.png`), the only colour here that is not the brand's; an `ink` button to email Naomi; a short `graphite` note.

The consumer provides the tiers (name, description, price), the email address and the payment hand-off; the PayPal button in the preview is a demo stub. The preview follows the site's EN/ES choice from `localStorage` (`ng_lang`). In the website kit, the form is on the Support screen.

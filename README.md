# IMAS — Facelift

Static version of the IMAS website redesign (D1 direction), published on GitHub Pages for review.

- `index.html`: homepage, variant D1 Dark
- `variante-dark-v1.html`, `variante-clean.html`: the other homepage variants (review only)
- `about-us.html`, `contact-us.html`

## Structure

| Path | Content |
|---|---|
| `imas-site.css` | The only stylesheet: fonts, tokens, components, motion |
| `assets/js/site.js` | Progressive enhancement only (mobile menu, reveal on scroll). The site works without it. |
| `assets/fonts/` | Raleway and Be Vietnam Pro, self-hosted (OFL) |
| `assets/imagery/`, `assets/illustrations/` | WebP images (illustrations: 800w and 1500w) |
| `assets/logo/` | Logos at 2x display size, favicon |

No third-party requests except the contact page photo, which is loaded from www.imas.eu.

## Before going live on a real domain

1. Remove `<meta name="robots" content="noindex, nofollow">` from the pages that go live, and add a `<link rel="canonical">` with the final URL.
2. Remove the variant pages and the `.variant-switch` block.
3. Replace the `mailto:` contact form with a server-side form (with spam protection).
4. Host the contact page photo locally.

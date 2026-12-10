# horoco.co site

Static site for horoco LLC: plain HTML, CSS, and a little vanilla JS, no build step. GitHub Pages serves it from `main` at www.horoco.co (see `CNAME`).

- Top-level pages: `index.html`, `privacy.html`, `support.html`, `terms.html`. They share `style.css`, `nav.js` (mobile nav toggle), and `favicon.svg`.
- `demos/pizza/` and `demos/plumber/` are made-up example businesses that show off the voice agent. Each has its own `style.css`, and they are marked `noindex`.
- Analytics is GoatCounter (`horocorob.goatcounter.com`). The voice widget loads from `api.horoco.co`. Add a new page's GoatCounter snippet the same way the existing pages do.

## Accessibility (always)

Keep the site at WCAG 2.2 Level AA. Before you ship a UI change, check:

- text contrast (4.5:1, or 3:1 for large text)
- that everything works from the keyboard
- a visible focus style
- accessible names, alt text, and form labels
- heading order
- that page zoom is not blocked

Never claim a certification or compliance level that was not actually checked.

## Fonts (always)

Self-host every font from `fonts/` with `@font-face`. Never load fonts from Google or any other third-party CDN, including `fonts.googleapis.com` and `fonts.gstatic.com`.

```html
<!-- no -->
<link href="https://fonts.googleapis.com/css2?family=Inter&display=swap" rel="stylesheet">
```

```css
/* yes */
@font-face {
  font-family: "Inter";
  font-weight: 400;
  font-display: swap;
  src: url("fonts/inter-latin-400.woff2") format("woff2");
}
```

Stylesheets under `demos/*/` point at the shared fonts with `../../fonts/...`. When you add a font, commit its `.woff2` file and its OFL license text to `fonts/`.

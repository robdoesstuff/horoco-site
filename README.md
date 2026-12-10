# horoco.co

Static website for **horoco LLC**, hosted on GitHub Pages at [www.horoco.co](https://www.horoco.co). Plain HTML, CSS, and a little vanilla JS, with no build step.

## Structure

- `index.html`: main landing page
- `privacy.html`: privacy policy
- `support.html`: support and FAQ
- `terms.html`: terms of service
- `style.css`: shared styles for the top-level pages
- `nav.js`: mobile navigation toggle
- `favicon.svg`: site icon
- `rob.jpg`: founder photo on the landing page
- `logo.png`: company logo (not currently used by any page)
- `fonts/`: self-hosted web fonts (Inter, Sora, Fraunces, Barlow Semi Condensed) and their OFL license files
- `demos/pizza/`, `demos/plumber/`: made-up example businesses that demo the voice agent. Each has its own `style.css`, and they are marked `noindex`.
- `CNAME`: GitHub Pages custom domain config
- `CLAUDE.md`: project rules for Claude Code (accessibility and fonts)

## Conventions

- Keep the site at WCAG 2.2 Level AA.
- Self-host all fonts from `fonts/`. Never load fonts from Google or another CDN.

See `CLAUDE.md` for details.

## Deployment

GitHub Pages deploys the site automatically from the `main` branch. Make sure GitHub Pages is enabled in the repository settings and the custom domain `www.horoco.co` has the right DNS records.

### DNS Setup

Point your domain to GitHub Pages:
- Add a CNAME record for `www` pointing to `<username>.github.io`
- Optionally add A records for the apex domain (`horoco.co`) pointing to GitHub's IPs

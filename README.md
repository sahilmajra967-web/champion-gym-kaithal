# Champion Gym — Kaithal, Haryana

Modern, premium, fully responsive website for **Champion Gym**, located near the New Bus Stand, Kaithal, Haryana.

**Tagline:** Build Your Body. Transform Your Life.

## Features

- Black / Red / White premium bodybuilding theme
- Fully responsive — mobile, tablet and desktop
- Sections: Home, About, Services, Workout Programs, Membership, Gallery, Contact
- Membership plans: Monthly ₹999 · 3-Month ₹2,799 · Yearly ₹14,999
- Membership enquiry form (name, phone, plan) → sends enquiry directly to WhatsApp
- Clickable phone number, floating WhatsApp button and Google Maps embed
- Gallery lightbox with keyboard support (← / → / Esc)
- Smooth scroll-reveal animations, scroll progress bar, active nav highlighting
- SEO: meta tags, Open Graph, Twitter card, JSON-LD `HealthClub` schema
- Zero dependencies, zero build step — fast loading static site

## Tech Stack

Plain **HTML5 + CSS3 + vanilla JavaScript**. No frameworks, no build tools required.

## Run Locally

Any static server works. Pick one:

```bash
# Option 1 — Python
python -m http.server 8080

# Option 2 — Node
npx serve .
```

Then open <http://localhost:8080> in your browser.

Or simply open `index.html` directly in a browser — everything works from the file system too.

## Deploy (GitHub Pages)

1. Push this repository to GitHub (already done if you cloned it).
2. Open the repo on GitHub → **Settings → Pages**.
3. Under **Source**, choose **Deploy from a branch**.
4. Select branch `main`, folder `/ (root)`, and click **Save**.
5. The site goes live at `https://<username>.github.io/<repo-name>/` within a couple of minutes.

Alternatives: drag-and-drop the folder at <https://app.netlify.com/drop> or connect the repo to Vercel/Cloudflare Pages.

## Project Structure

```
├── index.html      # All sections + SEO + schema markup
├── styles.css      # Theme, layout, responsive rules, animations
├── script.js       # Nav, scroll effects, form → WhatsApp, lightbox
└── images/         # Gym photos (gym-1 … gym-8)
```

## Contact Details (as configured)

| Item | Value |
|---|---|
| Gym name | Champion Gym |
| Location | Near New Bus Stand, Kaithal, Haryana |
| Phone / WhatsApp | [9729308205](https://wa.me/919729308205) |
| Monthly membership | ₹999 |
| 3-Month membership | ₹2,799 |
| Yearly membership | ₹14,999 |

To change the WhatsApp number, edit `WHATSAPP_NUMBER` at the top of `script.js` and update the `wa.me` / `tel:` links in `index.html`.

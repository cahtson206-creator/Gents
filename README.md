# GENTS Crafting — Website

A premium, responsive one-page website for **GENTS Crafting**, handcrafted personalised gifts made in Papua New Guinea.

Built with plain **HTML, CSS and JavaScript** — no build tools, no frameworks, no dependencies. Product visuals, patterns and the gallery use hand-written CSS and inline SVG, so there are no copyrighted images.

---

## Open the website

### Easiest method
1. Open the project folder.
2. Double-click **`index.html`**.
3. It opens in your browser. That's it.

> An internet connection is recommended on first load so the Google Fonts (Cormorant Garamond + Jost) download. If you are offline, the site falls back to elegant system serif/sans fonts and still works.

### Recommended: run a tiny local server
Useful for testing links and avoiding browser file restrictions.

**With Python installed:** open a terminal in this folder and run:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

**With VS Code:** install the *Live Server* extension, right-click `index.html`, and choose **Open with Live Server**.

**With Node.js:** run `npx serve .` and open the address shown.

---

## Folder structure

```
GENTS Crafting/
├── index.html          All page content and sections
├── css/
│   └── styles.css      Complete design system + responsive styles
├── js/
│   └── main.js         Business config + all interactions
├── assets/
│   ├── apple-touch-icon.png  Home-screen icon (180 × 180)
│   ├── favicon.svg        Browser tab icon (logo mark)
│   ├── logo-icon.svg      Icon-only logo used in the header, hero, About and footer
│   └── og-image.png       Social-sharing card (1200 × 630)
├── GentsONBlack.svg       Full logo — white + gold on black (dark backgrounds)
├── GentsONWhite.svg       Full logo — dark + gold on white (light backgrounds)
├── og-card.html           Source for the social-sharing image
├── robots.txt             Search-engine crawl instructions
├── sitemap.xml            Single-page sitemap (update the domain)
└── README.md              This guide
```

---

## What to edit first (important)

### 1. Phone, WhatsApp, email, social links
Open **`js/main.js`** and edit the `CONFIG` object at the very top:

```js
const CONFIG = {
  whatsappNumber: "67570000000",   // digits only, international format
  phoneDisplay: "+675 7000 0000",
  email: "hello@gentscrafting.pg",
  socials: {
    instagram: "",
    facebook: "",
    tiktok: ""
  }
};
```

- `whatsappNumber` must be **digits only**, including the country code. For PNG `+675 7123 4567`, use `"67571234567"`.
- The floating WhatsApp button, contact links, footer links and form handoff all update automatically.
- Social links stay as safe placeholders until you paste real URLs into `socials`.
- **Also update the static values in `index.html`:** search for `+675 7000 0000` and `hello@gentscrafting.pg` inside:
  - the JSON-LD block in `<head>` (for search engines),
  - the contact section,
  - the footer.
  The JavaScript replaces the visible text, but editing the HTML keeps the no-JS and SEO versions correct too.

### 2. Domain and social-sharing info
In **`index.html`** `<head>`:
- Replace `https://www.gentscrafting.pg/` in the canonical URL, `og:url`, `og:image`, `twitter:image` and JSON-LD `url`/`image` with your real domain.
- Replace the domain in `robots.txt` and `sitemap.xml` too, and update the sitemap's last-updated date if you wish.
- The 1200 × 630 social card is already included at `assets/og-image.png`; replace it if you prefer a photo.
- Adjust the business description, telephone, email and price range in the JSON-LD block.

### 3. Prices and products
All products are in the section with `id="showcase"` in **`index.html`**:

- Search for **`PGK`** to find every sample price.
- Change `From <strong>PGK 45</strong>` to your price.
- Cards marked `Price on request` can stay that way or be replaced with a figure.
- Change product names, descriptions, badges and category labels directly in the same cards.
- The note under the grid says prices are samples — update or remove it once your prices are final.

**Product filter categories** live on each card:

```html
<article class="product-card" data-category="personal">
```

Use `personal`, `couples`, `weddings` or `corporate`. The filter buttons are above the grid.

### 4. Product photos and gallery photos
The design intentionally uses rich CSS/SVG "art" visuals, so it looks complete without photos.

To use real photos:
1. Create `assets/images/`.
2. Add your optimised `.jpg` / `.webp` files (roughly 800–1200 px wide, under 250 KB each).
3. Replace a decorative visual, for example:

```html
<div class="product-card__media art art--gold">
  <span class="badge">Bestseller</span>
  <svg class="art__icon" aria-hidden="true"><use href="#i-keytag"></use></svg>
</div>
```

with:

```html
<div class="product-card__media">
  <img src="assets/images/legacy-keytag.jpg"
       alt="Handmade GENTS Crafting personalised key-tag"
       loading="lazy" decoding="async">
</div>
```

4. Add this CSS once (or put it in `css/styles.css`):

```css
.product-card__media img,
.gallery__art img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
```

For gallery images, replace `<span class="gallery__art art ...">` with an image while keeping the button wrapper and captions. Keep the JPEGs/WebPs compressed for mobile visitors.

### 5. Real testimonials and gallery claims
- The three reviews in the **Testimonials** section are **samples**. Replace names, quotes, locations and initials with real, permissioned customer feedback.
- The gallery note currently says visuals are design previews — remove it after adding real photography.
- The FAQ contains sample policy wording (deposits, timelines, delivery). Review it so it matches how you actually operate.

### 6. Hours, location and extra details
Search `index.html` for:
- `Mon–Fri, 9am–5pm (PGT)` — update your opening hours.
- `Port Moresby, Papua New Guinea` — update your studio/suburb if needed.
- `Est.` / `Crafted in Papua New Guinea` copy — adjust to your story.

### 7. Brand colours and fonts (optional)
All colours are defined once at the top of **`css/styles.css`** under `:root`:

```css
--ink: #12110f;        /* charcoal black */
--gold: #c8a24a;       /* main gold accent */
--gold-light: #e7cd8f; /* highlight gold */
--cream: #f7f2e8;      /* light sections */
--wood: #8a5a34;       /* warm wood tone */
```

Change these values to adjust the whole site at once. Fonts are loaded in `index.html` from Google Fonts; replace the `<link>` and the `--font-display` / `--font-body` variables to use different typefaces.

### 8. Logo and brand assets
The supplied logos live in the project root:

| File | Use |
| --- | --- |
| `GentsONBlack.svg` | Full lockup, white + gold on black — for dark backgrounds, print and social |
| `GentsONWhite.svg` | Full lockup, dark + gold on white — for light backgrounds and documents |
| `assets/logo-icon.svg` | Icon-only mark cropped from the lockup — used on the site |
| `assets/favicon.svg` | Browser tab icon built from the same mark |
| `assets/apple-touch-icon.png` | 180 × 180 home-screen icon for iPhone and iPad |
| `assets/og-image.png` | 1200 × 630 social card built from the black lockup |

- The full lockup appears wherever a complete logo fits off-site (invoices, signs, social profiles). The website uses the **icon-only** mark in four places: header brand, footer brand, hero emblem and About seal. Search `logo-icon.svg` in `index.html` to find them.
- To swap the logo later, replace `assets/logo-icon.svg`, `assets/favicon.svg` and `assets/apple-touch-icon.png` with versions of the new artwork. Keep the same proportions, or update the `width`/`height` attributes on the four `<img>` tags.
- `og-card.html` is the styled source for `assets/og-image.png`. Open it, edit the text if needed, and re-capture at 1200 × 630 after a logo or domain change.
- Both full SVGs were cleaned: an unused hidden raster preview was removed, taking each file from ~1.5 MB to ~12 KB without changing how it looks.

---

## How the order form works

The form does **not** use a backend server. When a visitor submits a valid form:

1. Their details are assembled into a neat message.
2. A confirmation panel appears with two choices:
   - **Send via WhatsApp** — opens WhatsApp with the order pre-filled.
   - **Send via Email** — opens their email app with the order pre-filled.
3. Nothing is sent until they press send inside WhatsApp or their email app.

This is ideal for a small business because it needs no hosting/database fees.

If you prefer enquiries to land directly in an inbox or spreadsheet, connect the form to a service such as **Formspree**, **Getform**, **Netlify Forms**, or **Web3Forms**. Replace the `submit` handler in `js/main.js` with the service's endpoint, or add `action`/`method` attributes to `<form id="order-form">`.

---

## Deploying the site

### Netlify (free, easiest drag-and-drop)
1. Go to [netlify.com/drop](https://app.netlify.com/drop).
2. Drag the whole project folder onto the page.
3. Netlify gives you a live URL. Add your own domain in Site settings → Domain management.

### GitHub Pages
1. Create a GitHub repository and upload these files.
2. Go to **Settings → Pages**.
3. Set the source to the `main` branch and `/root`.
4. Your site appears at `https://yourusername.github.io/repo-name/`.

### Traditional cPanel / shared hosting
Upload the contents of this folder to `public_html` using the File Manager or FTP. `index.html` must sit directly inside the web root.

After going live, update the canonical URL, `og:url` and JSON-LD `url` with the real address.

---

## Included features

- Sticky navigation with scroll-aware styling, active-section highlighting and an accessible mobile drawer.
- Brand logo across the header, footer, hero emblem and About seal, with a matching favicon and social-sharing card.
- Hero with both slogans, the "GENTS = Gentleman" note, and **View Products** / **Order Custom** buttons.
- Nine featured categories with custom SVG icons.
- Nine sample products with editable prices and an accessible category filter.
- "Perfect For" grid covering weddings, graduations, anniversaries, birthdays, schools, SMEs, NGOs, companies and personal gifts.
- Five-step custom-order process.
- Brand story, cultural design notes and PNG-made positioning.
- Masonry gallery with a keyboard-accessible lightbox, previous/next controls and product pre-selection.
- Testimonials and a six-question FAQ accordion.
- Order form (Name, Phone/WhatsApp, Email, Product Type, Quantity, Occasion, Message) with WhatsApp/email handoff.
- Floating WhatsApp order button.
- SEO meta tags, Open Graph tags, LocalBusiness JSON-LD, descriptive headings, semantic landmarks and favicon.
- Responsive layouts for mobile, tablet and desktop; reduced-motion and print styles; visible focus states; strong contrast.

---

## Quick pre-launch checklist

- [ ] WhatsApp number set in `js/main.js` **and** as static `tel:`/`wa.me` links in `index.html`.
- [ ] Real email address in `CONFIG.email` and the contact/footer/JSON-LD HTML.
- [ ] Prices updated (search `PGK`) and the sample-price note removed.
- [ ] Real product photos added to `assets/images/` (if available).
- [ ] Testimonials replaced with real customer reviews.
- [ ] Social URLs added in `CONFIG.socials`.
- [ ] Phone test: click every WhatsApp button and place a test order.
- [ ] Form test on a phone with both WhatsApp and email.
- [ ] Opening hours, location and FAQ policies confirmed.
- [ ] Logo displays correctly in the header, footer, hero, About seal and browser tab.
- [ ] Domain, canonical URL, Open Graph/Twitter image and JSON-LD updated.
- [ ] Test on a real phone, tablet and desktop; check that the mobile menu closes correctly.

---

## Notes

- No copyrighted photography is used. All product, gallery and pattern visuals are CSS gradients, woven-line patterns and inline SVG icons; the brand logo is the supplied GENTS Crafting artwork.
- Google Fonts are loaded from Google's CDN. If you need a fully offline site, download the font files and self-host them.
- The design uses modern CSS (`clamp`, grid, `backdrop-filter`, `dialog`, `inert`). It works in current Chrome, Edge, Safari, Firefox and mobile browsers.
- Sample company details, prices, reviews and policies are placeholders for presentation — replace them with verified business information before publishing.

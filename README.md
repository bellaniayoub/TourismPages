# Marrakech Tourism Transport Landing Page (WhatsApp-First)

A responsive, zero-dependency HTML/CSS/JavaScript landing page built for **Marrakech tourism transport** where every booking request, route inquiry, and CTA routes directly to **WhatsApp**.

## Files

- `index.html` — Marrakech-focused sections (RAK Airport pickups, Riad gate coordination, Agafay Desert, Essaouira, Ourika/Atlas, Casablanca) and WhatsApp-first quote builder.
- `styles.css` — Responsive design system with CSS custom properties (`:root` variables).
- `script.js` — WhatsApp message builder, EUR/MAD indicative rate estimator, fleet filters, route prefill, and FAQ accordion.

## Quick Setup Before Deploying

1. **Set Your WhatsApp Number (`script.js` & `index.html`)**
   - In `script.js`, set `CONFIG.whatsappNumber` to your Morocco WhatsApp Business number without `+` or spaces (example: `"212612345678"`).
   - Update the visible phone number and `Agrément Transport Touristique` license number in `index.html` (footer & JSON-LD).
2. **Adjust Rates & Routes**
   - Update `BASE_RATES` and `CONFIG.madPerEur` in `script.js`.
   - Update the route cards under `#routes` in `index.html` to match your exact vehicle prices.
3. **Add Real Photos**
   - Replace the SVG placeholders in `.fleet-visual` inside `index.html` with compressed `.webp` photos of your actual vehicles.
4. **Update Domain Metadata**
   - Replace `https://yourdomain.com` in `index.html` (`og:url`, `og:image`, and JSON-LD).

## Local Preview

Open `index.html` directly in your browser, or run:

```bash
npx serve .
# or with Python:
python -m http.server 8080
```

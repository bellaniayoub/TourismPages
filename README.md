# Bellani Transport — Marrakech Private Driver Landing Page

A responsive, zero-dependency HTML/CSS/JavaScript landing page built for an **individual private tourism driver** in Marrakech (`Bellani Transport`), with **100% WhatsApp-based booking** and a dedicated single-vehicle showcase.

## Files

- `index.html` — Bellani Transport layout (RAK Airport pickups, Riad gate coordination, Agafay Desert, Essaouira, Ourika/Atlas, Casablanca) and WhatsApp quote builder.
- `styles.css` — Responsive design system with CSS custom properties (`:root` variables).
- `script.js` — WhatsApp message builder, EUR/MAD indicative rate estimator, route prefill, and FAQ accordion.
- `logo.png` — Transparent brand icon used in the header, footer, and browser favicon.
- `vehicle.jpg` — Photo displayed in the `My Vehicle` section.

## Quick Setup Before Going Live

1. **Set Your WhatsApp Number (`script.js` & `index.html`)**
   - In `script.js`, set `CONFIG.whatsappNumber` to your Morocco WhatsApp number without `+` or spaces (example: `"212612345678"`).
   - Update the visible phone number and `Agrément Transport Touristique` license number in `index.html` (footer & JSON-LD).
2. **Update Vehicle Photo & Description**
   - Replace `vehicle.jpg` with a photo of your actual vehicle if desired and update the model/passenger description under `#vehicle` in `index.html`.
3. **Adjust Rates & Routes**
   - Update `BASE_RATES` and `CONFIG.madPerEur` in `script.js`.
   - Update the route cards under `#routes` in `index.html` to match your exact prices.

## Local Preview & Publishing

Open `index.html` directly in your browser, or push updates to GitHub Pages:

```powershell
git add .
git commit -m "Update Bellani Transport details"
git push
```

# Bellani Transport — Marrakech Private Driver Landing Page

A responsive, zero-dependency HTML/CSS/JavaScript landing page built for an **individual private tourism driver** in Marrakech (`Bellani Transport`), with **100% WhatsApp-based booking**, destination photography, privacy policy, and ad conversion tracking hooks.

## Files

- `index.html` — Bellani Transport landing page (RAK Airport pickups, Hyundai Staria showcase, Marrakech Medina / Agafay / Ourika gallery, sample rates, reviews, FAQ, and commented Google/Meta tracking tags).
- `privacy.html` — Privacy Policy, booking terms, and cancellation policy (required for Google Ads & Meta Ads).
- `styles.css` — Responsive design system with CSS custom properties (`:root` variables).
- `script.js` — WhatsApp message builder, EUR/MAD indicative rate estimator, route prefill, FAQ accordion, and `trackWhatsAppLead` conversion hooks.
- `logo.png` — Transparent brand icon used in the header, footer, and browser favicon.
- `vehicle.jpg` — Photo displayed in the `My Vehicle` section.
- `images/` — Service & destination photos (`service-airport.jpg`, `service-excursion.jpg`, `medina.jpg`, `agafay.jpg`, `ourika.jpg`).

## Pre-Ad Launch Checklist

1. **Set Your Real WhatsApp Number (`script.js` & `index.html`)**
   - In `script.js`, set `CONFIG.whatsappNumber` to your Morocco WhatsApp number without `+` or spaces (example: `"212612345678"`).
   - Update the visible phone number and `Agrément Transport Touristique` license number in `index.html` (footer & JSON-LD).
2. **Connect a Custom Domain**
   - Replace `https://yourdomain.com` in `index.html` (`og:url`, `og:image`, and JSON-LD) once your domain is connected.
3. **Replace Vehicle Photo & Sample Reviews**
   - Swap `vehicle.jpg` with a clean photo of your own Hyundai Staria (without dealer watermark) and replace sample reviews with real traveler feedback.
4. **Enable Conversion Tracking (Optional for Ads)**
   - Uncomment the Google Tag (`gtag`) and/or Meta Pixel snippet in `index.html` `<head>` and paste your real ID. `script.js` automatically fires lead events on WhatsApp booking clicks.

## Publishing Updates to GitHub Pages

```powershell
git add .
git commit -m "Add destination photos, privacy policy, and ad tracking hooks"
git push
```

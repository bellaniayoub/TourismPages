# Bellani Transport — Marrakech Private Driver Landing Page

A responsive, zero-dependency HTML/CSS/JavaScript landing page built for an **individual private tourism driver** in Marrakech (`Bellani Transport`), with **100% WhatsApp-based booking**, destination photography, privacy policy, and ad conversion tracking hooks.

## Files

- `index.html` — Bellani Transport landing page (RAK Airport pickups, Skoda Superb & Hyundai Staria showcase, Marrakech Medina / Agafay / Ourika gallery, sample rates, reviews, FAQ, and commented Google/Meta tracking tags).
- `privacy.html` — Privacy Policy, booking terms, and cancellation policy (required for Google Ads & Meta Ads).
- `styles.css` — Responsive design system with CSS custom properties (`:root` variables).
- `script.js` — WhatsApp message builder (`212652662887`), EUR/MAD indicative rate estimator by vehicle, route prefill, FAQ accordion, and `trackWhatsAppLead` conversion hooks.
- `logo.png` — Transparent brand icon used in the header, footer, and browser favicon.
- `vehicle.jpg` — Hyundai Staria photo displayed in `My Vehicles`.
- `images/` — Service, vehicle, and destination photos (`skoda-superb.jpg`, `service-airport.jpg`, `service-excursion.jpg`, `medina.jpg`, `agafay.jpg`, `ourika.jpg`).

## Pre-Ad Launch Checklist

1. **Verify Business Details (`index.html` & `script.js`)**
   - WhatsApp is set to `212652662887` (`+212 652-662-887`).
   - Update `Agrément Transport Touristique` license number in `index.html` footer before going live.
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

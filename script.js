/**
 * Bellani Transport (Marrakech) — WhatsApp Booking Logic
 * Vehicles: Skoda Superb (1–3 pax) & Hyundai Staria (up to 8 pax)
 */

const CONFIG = {
  whatsappNumber: "212652662887",
  madPerEur: 10, // Approximate display conversion (1 EUR ≈ 10 MAD)
};

// Indicative EUR price ranges by trip type & vehicle — adjust to your exact rates
const BASE_RATES = {
  airport: { superb: [20, 25], staria: [30, 40] },
  agafay: { superb: [50, 65], staria: [65, 85] },
  excursion: { superb: [80, 110], staria: [100, 140] },
  city: { superb: [120, 160], staria: [150, 210] },
};

document.addEventListener("DOMContentLoaded", () => {
  initYear();
  initMobileNav();
  initFaqAccordion();
  initWhatsAppLinks();
  initQuoteForm();
});

function buildWhatsAppUrl(message) {
  return `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/**
 * Fires Google Analytics / Google Ads and Meta Pixel events when a user
 * initiates a WhatsApp booking or chat (safe no-op if tags are not installed).
 */
function trackWhatsAppLead(source) {
  if (typeof window.gtag === "function") {
    window.gtag("event", "generate_lead", {
      event_category: "WhatsApp",
      event_label: source,
    });
  }
  if (typeof window.fbq === "function") {
    window.fbq("track", "Contact", { content_name: source });
  }
}

function initYear() {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

function initMobileNav() {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("primary-nav");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

function initFaqAccordion() {
  const triggers = document.querySelectorAll(".faq-trigger");
  triggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const expanded = trigger.getAttribute("aria-expanded") === "true";
      const panel = trigger.nextElementSibling;
      const icon = trigger.querySelector(".faq-icon");

      trigger.setAttribute("aria-expanded", String(!expanded));
      if (panel) panel.hidden = expanded;
      if (icon) icon.textContent = expanded ? "+" : "−";
    });
  });
}

function initWhatsAppLinks() {
  const defaultMsg =
    "Salam Bellani Transport! I would like to book or ask about a private ride in Marrakech.";
  const directLinks = [
    document.getElementById("floating-whatsapp"),
    document.getElementById("banner-whatsapp"),
    document.getElementById("footer-whatsapp-link"),
  ];

  directLinks.forEach((el) => {
    if (!el) return;
    el.href = buildWhatsAppUrl(defaultMsg);
    el.target = "_blank";
    el.rel = "noopener noreferrer";
    el.addEventListener("click", () => trackWhatsAppLead(el.id || "direct_whatsapp"));
  });
}

function initQuoteForm() {
  const form = document.getElementById("quote-form");
  const serviceSelect = document.getElementById("service-type");
  const vehicleSelect = document.getElementById("vehicle-choice");
  const passengersInput = document.getElementById("passengers");
  const estimateEl = document.getElementById("estimate-price");
  const statusEl = document.getElementById("form-status");

  if (!form || !vehicleSelect) return;

  const updateEstimate = () => {
    const service = serviceSelect.value;
    const vehicle = vehicleSelect.value;
    const [minEur, maxEur] = BASE_RATES[service]?.[vehicle] || [20, 35];
    const minMad = minEur * CONFIG.madPerEur;
    const maxMad = maxEur * CONFIG.madPerEur;
    estimateEl.textContent = `€${minEur} – €${maxEur} (${minMad}–${maxMad} MAD)`;
  };

  passengersInput.addEventListener("input", () => {
    const pax = Number(passengersInput.value) || 1;
    if (pax > 3 && vehicleSelect.value === "superb") {
      vehicleSelect.value = "staria";
    }
    updateEstimate();
  });

  serviceSelect.addEventListener("change", updateEstimate);
  vehicleSelect.addEventListener("change", updateEstimate);
  updateEstimate();

  // Prefill from My Vehicles cards
  document.querySelectorAll(".select-vehicle").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.dataset.vehicle) {
        vehicleSelect.value = btn.dataset.vehicle;
        updateEstimate();
      }
    });
  });

  // Prefill from Marrakech Popular Routes & Destinations
  document.querySelectorAll(".prefill-route").forEach((btn) => {
    btn.addEventListener("click", () => {
      const pickupEl = document.getElementById("pickup");
      const dropoffEl = document.getElementById("dropoff");
      if (pickupEl && btn.dataset.pickup) pickupEl.value = btn.dataset.pickup;
      if (dropoffEl && btn.dataset.dropoff) dropoffEl.value = btn.dataset.dropoff;
      if (btn.dataset.service) serviceSelect.value = btn.dataset.service;
      updateEstimate();
    });
  });

  const setStatus = (message, type) => {
    statusEl.textContent = message;
    statusEl.classList.remove("is-error", "is-success");
    if (type) statusEl.classList.add(type === "error" ? "is-error" : "is-success");
  };

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const pickup = document.getElementById("pickup").value.trim();
    const dropoff = document.getElementById("dropoff").value.trim();
    const pickupDate = document.getElementById("pickup-date").value;
    const customerName = document.getElementById("customer-name").value.trim();
    const flightNotes = document.getElementById("flight-notes").value.trim();

    if (!pickup || !dropoff || !pickupDate || !customerName) {
      setStatus("Please enter pickup, drop-off, date/time, and your name.", "error");
      return;
    }

    const serviceText = serviceSelect.options[serviceSelect.selectedIndex].text;
    const vehicleText = vehicleSelect.options[vehicleSelect.selectedIndex].text;

    const lines = [
      "Salam Bellani Transport! I would like to book a ride:",
      `• Name: ${customerName}`,
      `• Trip Type: ${serviceText}`,
      `• Vehicle: ${vehicleText}`,
      `• Pickup: ${pickup}`,
      `• Drop-off: ${dropoff}`,
      `• Date & Time: ${pickupDate.replace("T", " ")}`,
      `• Passengers: ${passengersInput.value}`,
      `• Website Estimate: ${estimateEl.textContent}`,
    ];

    if (flightNotes) {
      lines.push(`• Flight / Notes: ${flightNotes}`);
    }

    window.open(buildWhatsAppUrl(lines.join("\n")), "_blank", "noopener,noreferrer");
    trackWhatsAppLead(`quote_form_${serviceSelect.value}_${vehicleSelect.value}`);
    setStatus("Opening WhatsApp with your trip details ready to send.", "success");
  });
}

/**
 * Marrakech Tourism Transport — 100% WhatsApp Booking & Quote Logic
 * IMPORTANT: Replace `whatsappNumber` below with your real Morocco WhatsApp number
 * in international format without '+' or spaces (e.g., "212612345678").
 */

const CONFIG = {
  whatsappNumber: "212705567991",
  madPerEur: 10, // Approximate display conversion (1 EUR ≈ 10 MAD)
};

// Indicative EUR price ranges per vehicle — adjust to your exact Marrakech rates
const BASE_RATES = {
  airport: { sedan: [20, 30], van: [30, 45], minibus: [55, 80] },
  agafay: { sedan: [45, 65], van: [60, 85], minibus: [95, 130] },
  excursion: { sedan: [80, 115], van: [100, 145], minibus: [150, 210] },
  city: { sedan: [120, 180], van: [160, 230], minibus: [230, 320] },
};

document.addEventListener("DOMContentLoaded", () => {
  initYear();
  initMobileNav();
  initFleetFilter();
  initFaqAccordion();
  initWhatsAppLinks();
  initQuoteForm();
});

function buildWhatsAppUrl(message) {
  return `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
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

function initFleetFilter() {
  const buttons = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".fleet-card");
  if (!buttons.length || !cards.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      cards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !match);
      });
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
    "Salam! I would like to book or ask about a private transfer in Marrakech.";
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
  });
}

function initQuoteForm() {
  const form = document.getElementById("quote-form");
  const serviceSelect = document.getElementById("service-type");
  const vehicleSelect = document.getElementById("vehicle-class");
  const passengersInput = document.getElementById("passengers");
  const estimateEl = document.getElementById("estimate-price");
  const statusEl = document.getElementById("form-status");

  if (!form) return;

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
    if (pax > 7) {
      vehicleSelect.value = "minibus";
    } else if (pax > 3 && vehicleSelect.value === "sedan") {
      vehicleSelect.value = "van";
    }
    updateEstimate();
  });

  serviceSelect.addEventListener("change", updateEstimate);
  vehicleSelect.addEventListener("change", updateEstimate);
  updateEstimate();

  // Prefill from Fleet cards
  document.querySelectorAll(".select-vehicle").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.dataset.vehicle) {
        vehicleSelect.value = btn.dataset.vehicle;
        updateEstimate();
      }
    });
  });

  // Prefill from Marrakech Popular Routes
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
      "Salam! I would like to book a Marrakech transfer:",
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
    setStatus("Opening WhatsApp with your trip details ready to send.", "success");
  });
}

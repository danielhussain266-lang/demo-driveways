// Mobile nav toggle
const navToggle = document.getElementById("nav-toggle");
const mainNav = document.getElementById("main-nav");
if (navToggle && mainNav) {
  navToggle.addEventListener("click", () => mainNav.classList.toggle("open"));
  mainNav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => mainNav.classList.remove("open")));
}

// Scroll-reveal
const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && revealEls.length) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("is-revealed"); io.unobserve(e.target); } });
  }, { threshold: 0.15 });
  revealEls.forEach(el => io.observe(el));
} else {
  revealEls.forEach(el => el.classList.add("is-revealed"));
}

// Contact page: storage vs construction form toggle
const formToggleBtns = document.querySelectorAll(".form-toggle button");
const quoteForm = document.querySelector(".form-card .quote-form");
if (formToggleBtns.length && quoteForm) {
  formToggleBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      formToggleBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      quoteForm.dataset.kind = btn.dataset.form;
      const needField = quoteForm.querySelector("#need");
      if (needField) {
        needField.value = btn.dataset.form === "construction"
          ? "Cold store or freezer room construction"
          : "Cold / frozen storage";
      }
    });
  });
}

// Quote forms: send via FormSubmit.co (static site, no backend of our own)
const FORM_ENDPOINT = "https://formsubmit.co/ajax/info@mfscoldstorage.co.uk";
document.querySelectorAll(".quote-form").forEach(form => {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const btn = form.querySelector("button[type=submit]");
    const note = form.querySelector(".form-note");
    const kindLabel = form.dataset.kind === "construction" ? "Construction Enquiry" : "Storage Enquiry";
    const data = new FormData(form);
    data.set("_subject", `New ${kindLabel} — MFS Cold Storage Website`);
    data.set("_template", "table");
    data.set("_captcha", "false");
    data.set("enquiry_type", kindLabel);

    if (note) note.textContent = "";
    if (btn) { btn.disabled = true; btn.textContent = "Sending…"; }

    fetch(FORM_ENDPOINT, { method: "POST", body: data, headers: { Accept: "application/json" } })
      .then(res => { if (!res.ok) throw new Error("Request failed"); return res.json(); })
      .then(() => {
        if (btn) btn.textContent = "Enquiry sent — we'll be in touch";
        form.reset();
      })
      .catch(() => {
        if (btn) { btn.disabled = false; btn.textContent = "Send Enquiry"; }
        if (note) note.textContent = `Something went wrong sending that — please call us on ${form.dataset.phone || "the number above"} instead.`;
      });
  });
});

// WhatsApp widget: opens an in-page panel first; only sending (a quick
// reply or a typed message) hands off to an actual WhatsApp chat
const waToggle = document.getElementById("wa-toggle");
const waPanel = document.getElementById("wa-panel");
const waClose = document.getElementById("wa-close");
const waForm = document.getElementById("wa-form");
const waInput = document.getElementById("wa-input");
const WA_NUMBER = "447857853102";

function openWhatsApp(text) {
  window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
}

if (waToggle && waPanel) {
  waToggle.addEventListener("click", () => {
    const isOpen = !waPanel.hidden;
    waPanel.hidden = isOpen;
    waToggle.setAttribute("aria-expanded", String(!isOpen));
    if (!isOpen) waInput?.focus();
  });
  waClose?.addEventListener("click", () => {
    waPanel.hidden = true;
    waToggle.setAttribute("aria-expanded", "false");
  });
  document.querySelectorAll(".wa-chip").forEach(chip => {
    chip.addEventListener("click", () => openWhatsApp(chip.dataset.msg));
  });
  waForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = waInput.value.trim();
    if (text) openWhatsApp(text);
  });
}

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

// Quote forms: placeholder submit handler (no backend wired yet)
document.querySelectorAll(".quote-form").forEach(form => {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const btn = form.querySelector("button[type=submit]");
    if (btn) { btn.textContent = "Enquiry sent — we'll be in touch"; btn.disabled = true; }
  });
});

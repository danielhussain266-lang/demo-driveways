// ============================================================
// GROUNDWORK STUDIOS — CLINIC DRAFT, REDESIGN (v2)
// A new look for the Edgbaston Wellness Clinic draft. It reads the same
// treatments, prices, photographs and wording as clinic/sites/edgbaston
// and writes its own pages, so the live version is untouched.
//   node build.js clinic-v2     → dist/
// ============================================================

const fs   = require("fs");
const path = require("path");

const SRC  = __dirname;

function writeFile(filePath, content) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, content);
}
function copyDir(src, dest) {
  if (!fs.existsSync(src)) return;
  fs.mkdirSync(dest, { recursive: true });
  for (const e of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, e.name), d = path.join(dest, e.name);
    if (e.isDirectory()) copyDir(s, d); else fs.copyFileSync(s, d);
  }
}
const esc = (str) => String(str == null ? "" : str)
  .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// Typographic finish on the clinic's own words: curly quotes, and commas where they used a dash.
function tx(s) {
  return String(s == null ? "" : s)
    .replace(/\s*[—–]\s*/g, ", ")
    .replace(/([a-z]),(?=[A-Za-z])/g, "$1, ")
    .replace(/(\w)'(\w)/g, "$1\u2019$2")
    .replace(/(\w)'(\s|$|[.,;:!?])/g, "$1\u2019$2")
    .replace(/"([^"]*)"/g, "\u201C$1\u201D")
    .replace(/'([^']*)'/g, "\u2018$1\u2019");
}
const t = (s) => esc(tx(s));

const WA_PATH = "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z";

// `site` picks the business: clinic/sites/<site> holds its config, treatments and images. Edgbaston is the
// original redesign. Any other site brings its own clinic/v2/sites/<site>/variant.js: its look, its home page
// and any wording that differs from the Edgbaston defaults.
function build({ dist, base = "", site = "edgbaston" }) {
  const SITE    = path.join(SRC, "..", "sites", site);
  const c       = require(path.join(SITE, "site.config.js"));
  const data    = JSON.parse(fs.readFileSync(path.join(SITE, "treatments.json"), "utf8"));
  const details = JSON.parse(fs.readFileSync(path.join(SITE, "treatment-details.json"), "utf8"));
  const year    = new Date().getFullYear();
  const u       = (p) => base + p;
  const cats    = data.categories;
  const of      = (id) => data.treatments.filter(x => x.cat === id);
  const nTreat  = (n) => `${n} ${n === 1 ? "treatment" : "treatments"}`;

  // ── the look of this site, and the wording that differs from the Edgbaston defaults ──
  const V = Object.assign({
    theme: "navy", css: "site.css", schemaType: "MedicalClinic", colourSwitch: true,
    logo: { w: 120, h: 40, fw: 132, fh: 44 },
    fontLinks: `  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link rel="preconnect" href="https://api.fontshare.com" />
  <link href="https://api.fontshare.com/v2/css?f[]=erode@400&amp;display=swap" rel="stylesheet" />
  <link href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;700&amp;display=swap" rel="stylesheet" />
  <script>try{var th=localStorage.getItem("clinic-theme");if(th==="navy"||th==="teal")document.documentElement.setAttribute("data-theme",th)}catch(e){}</script>`,
  }, site === "edgbaston" ? {} : require(path.join(SRC, "sites", site, "variant.js")).look);
  const K = Object.assign({
    place: "Edgbaston", owner: "the clinic",
    nav: [["/treatments/", "Treatments"], ["/book/", "Book online"], ["/about/", "About"], ["/contact/", "Contact"]],
    navBook: ["Book", " a consultation"], bookLabel: "Book a consultation",
    closeHead: "Not sure where to start?", closeText: "Book a consultation and talk it through with a member of the team, or ask for a call back.",
    footerLine: "Private medical and aesthetics clinic in Edgbaston, Birmingham.",
    treatmentsLead: "Choose an area, or search the full list. Prices are shown where the clinic publishes them. Everything else is discussed at a consultation.",
    searchHint: "For example IV, peel or GP",
    bookDescription: `Book a consultation at ${c.BUSINESS_NAME} online. Choose a consultation, a practitioner and a time.`,
    bookTitle: "Book a consultation", bookLead: "Choose a consultation, pick a practitioner and a time that suits you. Your booking is made with the clinic directly.",
    pricesTitle: "Consultation prices", pricesNote: "Prices as listed on the clinic\u2019s booking page, including tax where applicable.",
    aboutTitle: "Look and feel great for life", aboutImage: c.HERO_IMAGE, aboutAlt: "The reception and consultation area at the clinic",
    teamHead: "Practitioners you can book with", teamLead: "As listed on the clinic\u2019s booking page. Photos and profiles to come.",
    contactLead: "The quickest way to see someone is to book a consultation online. For anything else, call, message us, or ask for a call back.",
    fineFrom: "Prices as published by the clinic.",
  }, site === "edgbaston" ? {} : require(path.join(SRC, "sites", site, "variant.js")).copy(c));

  // ── WhatsApp (the clinic's options, a sample number in the draft) ──
  const waOn   = !!(c.WHATSAPP_NUMBER && (c.WHATSAPP_OPTIONS || []).length);
  const waLink = (msg) => `https://wa.me/${c.WHATSAPP_NUMBER}?text=${encodeURIComponent(msg.replace(/\{name\}/g, c.BUSINESS_NAME))}`;
  const waAbout = (name) => waLink(`Hi {name}, I'd like to ask about ${name}. Could someone call me back?`);
  const waIcon = (s = 20) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${WA_PATH}"/></svg>`;
  const waList = () => `<ul class="wa-list">
      ${c.WHATSAPP_OPTIONS.map(o => `<li><a href="${esc(waLink(o.message))}" target="_blank" rel="noopener"><strong>${t(o.label)}</strong><small>${t(o.hint)}</small></a></li>`).join("\n      ")}
    </ul>`;
  const whatsapp = () => !waOn ? "" : `<div class="wa" id="wa">
  <div class="wa-panel" id="wa-panel" role="dialog" aria-labelledby="wa-title" hidden>
    <div class="wa-panel-head"><h2 id="wa-title">Message us on WhatsApp</h2><button type="button" id="wa-close" aria-label="Close WhatsApp menu">Close</button></div>
    ${waList()}
    ${c.DEMO_NOTICE ? '<p class="fine">Draft: this uses a sample number, so no real message will arrive.</p>' : ""}
  </div>
  <button type="button" class="wa-fab" id="wa-fab" aria-expanded="false" aria-controls="wa-panel">WhatsApp</button>
</div>`;

  // ── shared page parts ──
  const NAV = K.nav;

  function head({ title, description, canonical }) {
    const schema = { "@context": "https://schema.org", "@type": V.schemaType, name: c.BUSINESS_NAME, telephone: c.PHONE, email: c.EMAIL,
      address: { "@type": "PostalAddress", streetAddress: c.ADDRESS_LINES[0], addressLocality: c.CITY || "Birmingham", postalCode: c.POSTCODE || "B15 3AU", addressCountry: "GB" } };
    return `<!DOCTYPE html>
<html lang="en-GB" data-theme="${V.theme}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}" />
  <meta name="robots" content="noindex, nofollow" />
  <link rel="canonical" href="https://${esc(c.DOMAIN)}${esc(canonical)}" />
  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(description)}" />
  <meta property="og:type" content="website" />
${V.fontLinks}
  <link rel="stylesheet" href="${u("/css/" + V.css)}" />
  <script type="application/ld+json">${JSON.stringify(schema).replace(/</g, "\\u003c")}</script>
</head>
<body>
<a class="skip-link" href="#main">Skip to content</a>`;
  }

  const strip = () => !c.DEMO_NOTICE ? "" : `<div class="strip"><div class="container"><p>${t(c.DEMO_NOTICE)} <a href="${esc(c.STUDIO_URL)}" target="_blank" rel="noopener">Groundwork Studios</a></p></div></div>`;

  function header(current) {
    return `${strip()}
<header class="nav">
  <div class="container nav-inner">
    <a class="brand" href="${u("/")}" aria-label="${esc(c.BUSINESS_NAME)} home"><img src="${u("/images/logo.png")}" alt="${esc(c.LOGO_ALT)}" width="${V.logo.w}" height="${V.logo.h}" /></a>
    <nav class="nav-links" id="site-nav" aria-label="Main">
      <ul>${NAV.map(([href, label]) => `<li><a href="${u(href)}"${href === current ? ' aria-current="page"' : ""}>${label}</a></li>`).join("")}</ul>
      <a class="nav-phone" href="tel:${esc(c.PHONE_HREF)}">${esc(c.PHONE)}</a>
    </nav>
    <a class="btn nav-book" href="${u("/book/")}"><span>${K.navBook[0]}<span class="long">${K.navBook[1]}</span></span></a>
    <button class="nav-toggle" type="button" aria-controls="site-nav" aria-expanded="false">Menu</button>
  </div>
</header>`;
  }

  function closeBand() {
    return `<section class="sec band-ink close">
  <div class="container grid">
    <div class="cols-1-7 head-block">
      <h2>${t(K.closeHead)}</h2>
      <p class="lead">${t(K.closeText)}</p>
    </div>
    <div class="cols-8-12 close-side">
      <a class="btn btn-paper" href="${u("/book/")}">${t(K.bookLabel)}</a>
      <a class="btn btn-outline-paper" href="tel:${esc(c.PHONE_HREF)}">Call ${esc(c.PHONE)}</a>
    </div>
  </div>
</section>`;
  }

  function footer() {
    return `<footer class="footer">
  <div class="container">
    <div class="grid footer-grid">
      <div class="cols-1-5 footer-brand">
        <a href="${u("/")}" aria-label="${esc(c.BUSINESS_NAME)} home"><img src="${u("/images/logo.png")}" alt="${esc(c.LOGO_ALT)}" width="${V.logo.fw}" height="${V.logo.fh}" /></a>
        <p>${t(K.footerLine)}</p>
        ${c.INSTAGRAM_HANDLE ? `<p><a class="link" href="https://www.instagram.com/${esc(c.INSTAGRAM_HANDLE)}/" target="_blank" rel="noopener">@${esc(c.INSTAGRAM_HANDLE)} on Instagram</a></p>` : ""}
      </div>
      <div class="cols-6-12 grid footer-cols" style="grid-template-columns:repeat(3,minmax(0,1fr));gap:var(--gap-columns)">
        <div class="footer-col"><h2>Visit</h2><p>${c.ADDRESS_LINES.map(esc).join("<br />")}</p></div>
        <div class="footer-col"><h2>Contact</h2><p><a href="tel:${esc(c.PHONE_HREF)}">${esc(c.PHONE)}</a>${c.PHONE_NOTE ? `<br />${t(c.PHONE_NOTE)}` : ""}${c.EMAIL ? `<br /><a href="mailto:${esc(c.EMAIL)}">${esc(c.EMAIL)}</a>` : ""}</p></div>
        <div class="footer-col"><h2>Explore</h2><ul>${NAV.map(([href, label]) => `<li><a href="${u(href)}">${label}</a></li>`).join("")}</ul></div>
      </div>
    </div>
    <div class="footer-base">
      <small>&copy; ${year} ${esc(c.BUSINESS_NAME)}${c.DEMO_NOTICE ? " (draft concept)" : ""}. Draft by <a href="${esc(c.STUDIO_URL)}" target="_blank" rel="noopener">Groundwork Studios</a>.</small>
      ${c.DEMO_NOTICE && V.colourSwitch ? `<div class="theme-switch" role="group" aria-label="Preview colours"><small>Colours</small><button type="button" data-theme-set="navy" aria-pressed="true">Navy</button><button type="button" data-theme-set="teal" aria-pressed="false">Teal</button></div>` : ""}
    </div>
  </div>
</footer>
${whatsapp()}
<script src="${u("/js/site.js")}" defer></script>
</body>
</html>`;
  }

  function pageHead({ crumbs, title, lead }) {
    return `<section class="page-head">
  <div class="container">
    ${crumbs ? `<nav class="crumbs" aria-label="Breadcrumb">${crumbs}</nav>` : ""}
    <h1>${t(title)}</h1>
    ${lead ? `<p class="lead">${t(lead)}</p>` : ""}
  </div>
</section>`;
  }

  // First sentence or two of the clinic's own description, kept short for a list row.
  function summaryOf(x) {
    const text = tx(((details[x.slug] || {}).intro || [])[0] || "");
    if (text.length <= 150) return text;
    const cut = text.slice(0, 150);
    const stop = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf("! "), cut.lastIndexOf("? "));
    return stop > 60 ? cut.slice(0, stop + 1) : cut.slice(0, cut.lastIndexOf(" ")) + "\u2026";
  }
  const detailHref = (x) => u(`/treatments/${x.cat}/${x.slug}/`);

  const menuRow = (x) => {
    const sum = summaryOf(x);
    return `<li data-name="${esc((x.name + " " + x.kind).toLowerCase())}"><a href="${detailHref(x)}">
      <span class="name">${t(x.name)}</span>
      <span class="price${x.price ? "" : " none"}">${x.price ? t(x.price) : "Price on consultation"}</span>
      <span class="note">${t(x.kind)}${sum ? `. ${esc(sum)}` : ""}</span>
    </a></li>`;
  };

  function instagramSection() {
    const posts = c.INSTAGRAM_POSTS || [];
    if (!c.INSTAGRAM_HANDLE || !posts.length) return "";
    return `<section class="sec" id="instagram">
  <div class="container">
    <div class="head-block cols-1-7" style="margin-bottom:var(--space-2xl)">
      <h2>See what we\u2019ve been up to</h2>
      <p class="lead">Recent posts from the clinic. Follow for updates, information and news.</p>
    </div>
    <div class="rail" tabindex="0" aria-label="Instagram posts, scroll sideways">
      ${posts.map((code, i) => `<div class="rail-item"><iframe src="https://www.instagram.com/p/${esc(code)}/embed/" title="Instagram post ${i + 1} from ${esc(c.BUSINESS_NAME)}" loading="lazy" scrolling="no" allowtransparency="true"></iframe></div>`).join("\n      ")}
    </div>
    <p style="margin-top:var(--space-lg)"><a class="btn btn-line" href="https://www.instagram.com/${esc(c.INSTAGRAM_HANDLE)}/" target="_blank" rel="noopener">Follow @${esc(c.INSTAGRAM_HANDLE)}</a></p>
  </div>
</section>`;
  }

  function mapEmbed() {
    const d = 0.004, lat = c.MAP_LAT, lon = c.MAP_LON;
    const bbox = [lon - d * 1.6, lat - d, lon + d * 1.6, lat + d].map(n => n.toFixed(5)).join("%2C");
    return `<div class="map"><iframe title="Map showing ${esc(c.BUSINESS_NAME)}" loading="lazy" src="https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&amp;layer=mapnik&amp;marker=${lat}%2C${lon}"></iframe></div>`;
  }

  const consultRows = (list) => `<ul class="rows">
      ${list.map(x => { const meta = [x.mins ? x.mins + " minutes" : "", x.note || ""].filter(Boolean).join(", "); return `<li><span class="what">${t(x.name)}</span><span class="cost num">${t(x.price)}</span>${meta ? `<span class="meta">${t(meta)}</span>` : ""}</li>`; }).join("\n      ")}
    </ul>`;

  // Booking by request (Midland Skin): a form that posts nowhere in the draft
  function requestForm() {
    const T = c.TEXT || {};
    return `<form class="form" id="request-form" novalidate>
          <h2>${t(T.REQUEST_HEADING || "Request an appointment")}</h2>
          <p>${t(T.REQUEST_TEXT || "Tell us what you need and the team will confirm your appointment.")}</p>
          <div class="field"><label for="r-name">Name</label><input type="text" id="r-name" name="name" autocomplete="name" required /></div>
          <div class="field"><label for="r-phone">Phone number</label><input type="tel" id="r-phone" name="phone" autocomplete="tel" inputmode="tel" required /></div>
          <div class="field"><label for="r-email">Email</label><input type="email" id="r-email" name="email" autocomplete="email" required /></div>
          <div class="field"><label for="r-type">Which appointment?</label>
            <select id="r-type" name="type" required><option value="">Choose one</option>${(c.CONSULTATIONS || []).map(x => `<option>${t(x.name)}</option>`).join("")}<option>Not sure, please advise</option></select></div>
          <div class="field"><label for="r-note">Anything we should know? (optional)</label><textarea id="r-note" name="note" rows="3"></textarea></div>
          <div class="actions"><button type="submit" class="btn">${t(T.REQUEST_HEADING || "Request an appointment")}</button></div>
          <p class="status" id="request-status" role="status" hidden></p>
          ${c.DEMO_NOTICE ? '<p class="fine">Draft: this form does not send anything yet.</p>' : ""}
        </form>
        <p class="fine">Prefer to talk? <a class="link" href="tel:${esc(c.PHONE_HREF)}">Call ${esc(c.PHONE)}</a>${c.PHONE_NOTE ? ` (${t(c.PHONE_NOTE)})` : ""}.</p>`;
  }

  // ── pages ──

  function homePage() {
    const a = c.ASSURANCE, e = c.EMAIL_SIGNUP;
    return head({ title: c.META_TITLE, description: c.META_DESCRIPTION, canonical: "/" }) + `
${header("/")}
<main id="main">
  <section class="hero">
    <div class="container grid hero-grid">
      <div class="cols-1-6 hero-copy">
        <h1>${t(c.HERO_HEADLINE)}</h1>
        <p class="lead">Doctors, surgeons and aesthetic practitioners under one roof.</p>
        <div class="actions">
          <a class="btn" href="${u("/book/")}">Book a consultation</a>
          <a class="link" href="${u("/contact/")}#callback">Request a call back</a>
        </div>
      </div>
      <div class="cols-7-12 areas">
        <h2 class="areas-title">Treatments and medical services</h2>
        <ul class="index index-lead">
          ${cats.map(k => `<li><a href="${u("/treatments/" + k.id + "/")}"><span class="name">${t(k.name)}</span><span class="count num">${nTreat(of(k.id).length)}</span><span class="note">${t(c.CATEGORY_BLURBS[k.id])}</span></a></li>`).join("\n          ")}
        </ul>
      </div>
    </div>
  </section>

  <section class="sec-tight">
    <div class="container">
      <figure class="room">
        <img src="${u(c.HERO_IMAGE)}" alt="The reception and consultation area at the clinic" width="1800" height="1000" fetchpriority="high" />
        <figcaption>The clinic at ${t(c.ADDRESS_LINES[0])}, Edgbaston.</figcaption>
      </figure>
      <div class="grid" style="margin-top:var(--section-gap-s);align-items:end">
        <p class="statement cols-1-7">Look and feel great for life.</p>
        <div class="statement-aside cols-8-12">
          <p>${t(c.ABOUT_INTRO)}</p>
          <p><a class="link" href="${u("/about/")}">About the clinic</a></p>
        </div>
      </div>
    </div>
  </section>

  <section class="sec band">
    <div class="container grid">
      <div class="cols-1-5 head-block">
        <h2>Book a consultation, see the price first</h2>
        <p class="lead">Choose a consultation, pick a practitioner and a time, and book. No bouncing between websites.</p>
        <div class="actions" style="margin-top:var(--space-md)"><a class="btn" href="${u("/book/")}">Book online</a></div>
      </div>
      <div class="cols-7-12">
        ${consultRows(c.CONSULTATIONS.slice(0, 6))}
        <p class="rows-foot"><a class="link" href="${u("/book/")}#prices">See all consultations</a></p>
      </div>
    </div>
  </section>

  ${a ? `<section class="sec" id="trust">
    <div class="container grid">
      <div class="cols-1-5 head-block"><h2>A clinic you can trust</h2></div>
      <div class="cols-6-12" style="display:grid;gap:var(--space-xl)">
        <p class="trust-text">${t(a.TEXT)}</p>
        <ul class="logos" aria-label="Regulators and professional bodies">
          ${a.LOGOS.map(l => `<li><img src="${u(l.src)}" alt="${esc(l.alt)}" loading="lazy" width="236" height="72" /></li>`).join("\n          ")}
        </ul>
        ${c.DEMO_NOTICE ? `<p class="fine">Draft: the wording and logos are taken from ${K.owner}\u2019s current website, and ${K.owner} must confirm them.</p>` : ""}
      </div>
    </div>
  </section>` : ""}

  ${instagramSection()}

  ${e ? `<section class="sec band" id="signup">
    <div class="container grid">
      <div class="cols-1-5 head-block"><h2>${t(e.HEADING)}</h2><p class="lead">${t(e.TEXT)}</p></div>
      <form class="cols-7-12 form" id="signup-form" novalidate${e.ACTION ? ` action="${esc(e.ACTION)}" method="post"` : ""}>
        <div class="field"><label for="s-email">Email address</label><input type="email" id="s-email" name="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required /></div>
        <label class="check"><input type="checkbox" id="s-consent" name="consent" required /> <span>${t(e.CONSENT)}</span></label>
        <div class="actions"><button type="submit" class="btn">Sign up</button></div>
        <p class="status" id="signup-status" role="status" hidden></p>
        <p class="fine">We\u2019ll only use your email to send the updates you asked for.${c.DEMO_NOTICE && !e.ACTION ? " Draft: this form does not send or store anything yet." : ""}</p>
      </form>
    </div>
  </section>` : ""}

  <section class="sec" id="visit">
    <div class="container grid">
      <div class="cols-1-5 head-block">
        <h2>In Edgbaston Village</h2>
        <dl class="facts" style="margin-top:var(--space-lg)">
          <div><dt>Address</dt><dd>${c.ADDRESS_LINES.map(esc).join(", ")}</dd></div>
          <div><dt>Phone</dt><dd><a href="tel:${esc(c.PHONE_HREF)}">${esc(c.PHONE)}</a></dd></div>
          ${c.EMAIL ? `<div><dt>Email</dt><dd><a href="mailto:${esc(c.EMAIL)}">${esc(c.EMAIL)}</a></dd></div>` : ""}
        </dl>
      </div>
      <div class="cols-6-12">${mapEmbed()}</div>
    </div>
  </section>

  ${closeBand()}
</main>
${footer()}`;
  }

  function treatmentsPage() {
    return head({ title: `Treatments | ${c.BUSINESS_NAME}`, description: `All treatments${site === "edgbaston" ? " and medical services" : ""} at ${c.BUSINESS_NAME}, ${K.place}. Search, then ${K.bookLabel.toLowerCase()}.`, canonical: "/treatments/" }) + `
${header("/treatments/")}
<main id="main">
  ${pageHead({ title: "Everything we offer", lead: K.treatmentsLead })}
  <section class="sec-tight" style="padding-top:0">
    <div class="container">
      <div class="tools">
        <div class="filters" id="area-filter" role="group" aria-label="Choose a treatment area">
          <button type="button" data-area="all" aria-pressed="true">All ${data.treatments.length}</button>
          ${cats.map(k => `<button type="button" data-area="${k.id}" aria-pressed="false">${t(k.name)} ${of(k.id).length}</button>`).join("\n          ")}
        </div>
        <div class="field search">
          <label for="tr-search">Search treatments</label>
          <input type="search" id="tr-search" placeholder="${esc(K.searchHint)}" autocomplete="off" />
        </div>
        <p class="search-status" id="tr-status" role="status" aria-live="polite"></p>
      </div>
      ${cats.map(k => `<section class="tr-group" data-group data-area="${k.id}" id="${k.id}">
        <h2><a href="${u("/treatments/" + k.id + "/")}">${t(k.name)}</a></h2>
        <ul class="index menu-row">
          ${of(k.id).map(menuRow).join("\n          ")}
        </ul>
      </section>`).join("\n      ")}
    </div>
  </section>
  ${closeBand()}
</main>
${footer()}`;
  }

  function categoryPage(k) {
    return head({ title: `${k.name} | ${c.BUSINESS_NAME}`, description: `${k.name} at ${c.BUSINESS_NAME}, ${K.place}. ${c.CATEGORY_BLURBS[k.id]}`, canonical: `/treatments/${k.id}/` }) + `
${header("/treatments/")}
<main id="main">
  ${pageHead({ crumbs: `<a href="${u("/treatments/")}">Treatments</a> <span aria-hidden="true">/</span> <span>${t(k.name)}</span>`, title: k.name, lead: c.CATEGORY_BLURBS[k.id] })}
  <section class="sec-tight" style="padding-top:0">
    <div class="container">
      <ul class="index menu-row">
        ${of(k.id).map(menuRow).join("\n        ")}
      </ul>
      <p class="rows-foot">Looking for something else? <a class="link" href="${u("/treatments/")}">See every treatment</a>, or <a class="link" href="${u("/contact/")}#callback">request a call back</a>.</p>
    </div>
  </section>
  ${closeBand()}
</main>
${footer()}`;
  }

  function treatmentPage(x) {
    const k = cats.find(y => y.id === x.cat);
    const d = details[x.slug] || { intro: [], facts: {}, faqs: [] };
    const f = d.facts || {};
    const rows = [["Price", x.price || "On consultation"], f.time ? ["Treatment time", f.time] : null, f.downtime ? ["Downtime", f.downtime] : null, f.risks ? ["Possible effects", f.risks] : null, ...(d.factsList || []).map(r => [r[0], r[1]])].filter(Boolean);
    return head({ title: `${x.name} | ${c.BUSINESS_NAME}`, description: tx((d.intro || [])[0] || `${x.name} at ${c.BUSINESS_NAME}, ${K.place}.`).slice(0, 155), canonical: `/treatments/${x.cat}/${x.slug}/` }) + `
${header("/treatments/")}
<main id="main">
  ${pageHead({ crumbs: `<a href="${u("/treatments/")}">Treatments</a> <span aria-hidden="true">/</span> <a href="${u("/treatments/" + k.id + "/")}">${t(k.name)}</a> <span aria-hidden="true">/</span> <span>${t(x.name)}</span>`, title: x.name })}
  <section class="sec-tight" style="padding-top:0">
    <div class="container grid detail">
      <div class="cols-1-7 prose">
        <p class="kind muted">${t(x.kind)}</p>
        ${(d.intro || []).map((p, i) => `<p${i === 0 ? ' class="lead"' : ""}>${t(p)}</p>`).join("\n        ")}
        ${(x.prices || []).length ? `<h2>Prices</h2>
        <ul class="price-list">
          ${x.prices.map(r => `<li><span>${t(r.label)}${r.note ? ` <small>${t(r.note)}</small>` : ""}</span><strong class="num">${t(r.price)}</strong></li>`).join("\n          ")}
        </ul>
        <p class="fine">${t(K.fineFrom)}</p>` : ""}
        ${(d.faqs || []).length ? `<h2>Common questions</h2>
        <div class="faq">
          ${d.faqs.map(q => `<details><summary>${t(q.q)}</summary><p>${t(q.a)}</p></details>`).join("\n          ")}
        </div>` : ""}
        <p class="fine">${c.DEMO_NOTICE ? `Draft: this text is ${K.owner}\u2019s own wording from their website, and ${K.owner} should check and approve it. ` : ""}${x.orig ? `<a class="link" href="${esc(x.orig)}" target="_blank" rel="noopener">See it on their current website</a>` : ""}</p>
      </div>
      <aside class="cols-9-12 aside" aria-label="At a glance">
        <p class="aside-title">At a glance</p>
        <dl>${rows.map(r => `<div><dt>${t(r[0])}</dt><dd>${t(r[1])}</dd></div>`).join("")}</dl>
        <div class="stack">
          <a class="btn" href="${u("/book/")}">${t(K.bookLabel)}</a>
          ${waOn ? `<a class="btn btn-line" href="${esc(waAbout(x.name))}" target="_blank" rel="noopener">Ask about this on WhatsApp</a>` : ""}
        </div>
      </aside>
    </div>
  </section>
  ${closeBand()}
</main>
${footer()}`;
  }

  function bookPage() {
    return head({ title: `Book Online | ${c.BUSINESS_NAME}`, description: K.bookDescription, canonical: "/book/" }) + `
${header("/book/")}
<main id="main">
  ${pageHead({ title: K.bookTitle, lead: K.bookLead })}
  <section class="sec-tight" style="padding-top:0">
    <div class="container grid book-grid">
      <div class="cols-1-7 book-main">
        ${c.BOOKING_NOTE ? `<p class="note-box">${t(c.BOOKING_NOTE)}</p>` : ""}
        ${c.BOOKING_MODE === "request" ? requestForm() : `<div class="frame"><iframe id="book-iframe" title="Online booking for ${esc(c.BUSINESS_NAME)}" src="${esc(c.BOOKING_URL)}" scrolling="no" loading="lazy"></iframe></div>
        <p class="fine">Having trouble? <a class="link" href="${esc(c.BOOKING_URL)}" target="_blank" rel="noopener">Open the booking page in a new tab</a> or <a class="link" href="tel:${esc(c.PHONE_HREF)}">call ${esc(c.PHONE)}</a>.</p>`}
      </div>
      <aside class="cols-9-12 aside" id="prices" aria-label="Consultation prices">
        <p class="aside-title">${t(K.pricesTitle)}</p>
        ${consultRows(c.CONSULTATIONS)}
        <p class="fine">${t(K.pricesNote)}</p>
        <p>Prefer to talk? Call <a class="link" href="tel:${esc(c.PHONE_HREF)}">${esc(c.PHONE)}</a>, or <a class="link" href="${u("/contact/")}#callback">request a call back</a>.</p>
      </aside>
    </div>
  </section>
</main>
${footer()}`;
  }

  function aboutPage() {
    return head({ title: `About | ${c.BUSINESS_NAME}`, description: c.ABOUT_INTRO, canonical: "/about/" }) + `
${header("/about/")}
<main id="main">
  ${pageHead({ title: K.aboutTitle, lead: c.ABOUT_INTRO })}
  <section class="sec-tight" style="padding-top:0">
    <div class="container grid" style="align-items:start">
      <figure class="room cols-1-7"><img src="${u(K.aboutImage)}" alt="${esc(K.aboutAlt)}" width="1800" height="1000" loading="lazy" style="aspect-ratio:4/3" /></figure>
      <div class="cols-8-12 prose">
        ${c.ABOUT_TEXT.map((p, i) => `<p${i === c.ABOUT_TEXT.length - 1 && c.DEMO_NOTICE ? ' class="fine"' : ""}>${t(p)}</p>`).join("\n        ")}
      </div>
    </div>
  </section>
  ${(c.TEAM || []).length ? `<section class="sec band">
    <div class="container grid">
      <div class="cols-1-5 head-block"><h2>${t(K.teamHead)}</h2><p class="lead">${t(K.teamLead)}</p></div>
      <ul class="cols-7-12 team">
        ${c.TEAM.map(m => `<li><span class="who">${t(m.name)}</span><span class="role">${t(m.role)}</span></li>`).join("\n        ")}
      </ul>
    </div>
  </section>` : ""}
  ${instagramSection()}
  ${closeBand()}
</main>
${footer()}`;
  }

  function contactPage() {
    return head({ title: `Contact | ${c.BUSINESS_NAME}`, description: `Contact ${c.BUSINESS_NAME} at ${c.ADDRESS_LINES.join(", ")}. Phone, email, call back request and online booking.`, canonical: "/contact/" }) + `
${header("/contact/")}
<main id="main">
  ${pageHead({ title: "Get in touch", lead: K.contactLead })}
  <section class="sec-tight" style="padding-top:0">
    <div class="container grid" style="align-items:start;row-gap:var(--space-2xl)">
      <div class="cols-1-5" style="display:grid;gap:var(--space-xl)">
        <dl class="facts">
          <div><dt>Where we are</dt><dd>${c.ADDRESS_LINES.map(esc).join("<br />")}</dd></div>
          <div><dt>Talk to us</dt><dd><a href="tel:${esc(c.PHONE_HREF)}">${esc(c.PHONE)}</a>${c.PHONE_NOTE ? `<br />${t(c.PHONE_NOTE)}` : ""}${c.EMAIL ? `<br /><a href="mailto:${esc(c.EMAIL)}">${esc(c.EMAIL)}</a>` : ""}</dd></div>
          ${(c.HOURS || []).length ? `<div><dt>Opening hours</dt><dd>${c.HOURS.map(h => `${t(h[0])}: ${t(h[1])}`).join("<br />")}</dd></div>` : ""}
        </dl>
        ${waOn ? `<div><p class="aside-title">Message us on WhatsApp</p>${waList()}</div>` : ""}
      </div>
      <div class="cols-7-12" style="display:grid;gap:var(--space-xl)">
        ${mapEmbed()}
        <form class="form" id="callback" novalidate>
          <h2>Request a call back</h2>
          <p>Leave your number and a member of the team will call you.</p>
          <div class="field"><label for="m-name">Name</label><input type="text" id="m-name" name="name" autocomplete="name" required /></div>
          <div class="field"><label for="m-phone">Phone number</label><input type="tel" id="m-phone" name="phone" autocomplete="tel" inputmode="tel" required /></div>
          <div class="field"><label for="m-topic">What is it about? (optional)</label>
            <select id="m-topic" name="topic"><option value="">Choose one</option>${cats.map(k => `<option>${t(k.name)}</option>`).join("")}<option>Something else</option></select></div>
          <div class="actions"><button type="submit" class="btn">Request a call back</button></div>
          <p class="status" id="callback-status" role="status" hidden></p>
          ${c.DEMO_NOTICE ? '<p class="fine">Draft: this form does not send anything yet.</p>' : ""}
        </form>
      </div>
    </div>
  </section>
  ${closeBand()}
</main>
${footer()}`;
  }

  // ── write ──
  // A site with its own variant builds its own home page from the same helpers.
  const ctx = { c, K, V, t, esc, tx, u, data, details, cats, of, nTreat, head, header, footer, closeBand, pageHead, menuRow, summaryOf, detailHref,
    consultRows, mapEmbed, instagramSection, waOn, waList, waLink, year };
  const home = site === "edgbaston" ? homePage : () => require(path.join(SRC, "sites", site, "variant.js")).home(ctx);
  writeFile(path.join(dist, "index.html"),            home());
  writeFile(path.join(dist, "treatments/index.html"), treatmentsPage());
  cats.forEach(k => writeFile(path.join(dist, `treatments/${k.id}/index.html`), categoryPage(k)));
  data.treatments.forEach(x => writeFile(path.join(dist, `treatments/${x.cat}/${x.slug}/index.html`), treatmentPage(x)));
  writeFile(path.join(dist, "book/index.html"),       bookPage());
  writeFile(path.join(dist, "about/index.html"),      aboutPage());
  writeFile(path.join(dist, "contact/index.html"),    contactPage());
  copyDir(path.join(SRC, "css"), path.join(dist, "css"));
  copyDir(path.join(SRC, "sites", site, "css"), path.join(dist, "css"));
  copyDir(path.join(SRC, "js"),  path.join(dist, "js"));
  copyDir(path.join(SITE, "images"), path.join(dist, "images"));
  console.log(`\u2705 Clinic redesign build complete (${site}) \u2192 ${path.relative(process.cwd(), dist) || "."} (${data.treatments.length} treatments)`);
}

module.exports = { build };

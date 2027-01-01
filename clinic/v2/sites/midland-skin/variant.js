// Midland Skin, redesigned: a quiet, fees-first page. Consultant-led care, so it is plain and exact:
// the real photograph of a consultation, the fee schedule as a table, the eight areas as a numbered list.
const { signup, visit } = require("../_shared.js");

const look = {
  theme: "midland", css: "midland.css", colourSwitch: false,
  logo: { w: 197, h: 38, fw: 216, fh: 42 },
  fontLinks: `  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600&amp;family=IBM+Plex+Mono:wght@400;500&amp;display=swap" rel="stylesheet" />`,
};

function copy(c) {
  const T = c.TEXT;
  return {
    place: "Birmingham", owner: "the clinic",
    nav: [["/treatments/", "Treatments"], ["/book/", T.NAV_BOOK || "Appointments"], ["/about/", "About"], ["/contact/", "Contact"]],
    navBook: ["Request", " an appointment"], bookLabel: T.HERO_CTA,
    closeHead: "Not sure which appointment you need?",
    closeText: "Request an appointment and the team will advise, or call the clinic.",
    footerLine: "Consultant-led private dermatology and oculoplastic clinic on Harborne Road, Birmingham.",
    treatmentsLead: "Eight areas of care, led by consultants. Choose one, or search. Fees are shown where the clinic publishes them.",
    searchHint: "For example mole, laser or hair",
    bookDescription: `Request an appointment at ${c.BUSINESS_NAME}, Birmingham. ${T.BOOK_HERO_TEXT}`,
    bookTitle: T.HERO_CTA, bookLead: T.BOOK_HERO_TEXT,
    pricesTitle: T.PRICE_PANEL_TITLE, pricesNote: T.BOOK_PRICES_NOTE,
    aboutTitle: T.ABOUT_HEADING, aboutImage: c.ABOUT_IMAGE, aboutAlt: T.ABOUT_IMG_ALT,
    teamHead: "The consultants", teamLead: T.TEAM_SUB,
    contactLead: "Call the clinic, Monday to Friday, 9am to 5pm, or request an appointment online.",
    fineFrom: "Fees as published by the clinic on its fees page.",
  };
}

function home(x) {
  const { c, K, t, esc, u, data, cats, of, nTreat, head, header, footer, closeBand } = x;
  const T = c.TEXT;
  const facts = c.TRUST.map(f => [f.label, f.value.replace("{count}", String(data.treatments.length))]);
  return head({ title: c.META_TITLE, description: c.META_DESCRIPTION, canonical: "/" }) + `
${header("/")}
<main id="main">
  <section class="hero">
    <div class="container grid hero-grid">
      <div class="hero-copy cols-1-7">
        <h1>${t(c.HERO_HEADLINE)}</h1>
        <p class="lead">Published fees, so you know the cost before you book.</p>
        <div class="actions">
          <a class="btn" href="${u("/book/")}">${t(T.HERO_CTA)}</a>
          <a class="link" href="${u("/book/")}#prices">See the fees</a>
        </div>
      </div>
      <figure class="hero-photo cols-8-12">
        <img src="${u(c.HERO_IMAGE)}" alt="${esc(T.ABOUT_IMG_ALT)}" width="1400" height="787" fetchpriority="high" />
      </figure>
    </div>
  </section>

  <section class="sec schedule" id="fees">
    <div class="container">
      <div class="grid schedule-head">
        <h2 class="cols-1-7">${t(T.PRICE_PANEL_TITLE)}</h2>
        <p class="lead cols-8-12">Every treatment starts with an initial assessment. All appointments are prepaid.</p>
      </div>
      <table class="fees">
        <thead><tr><th scope="col">Appointment</th><th scope="col" class="t-time">Time</th><th scope="col" class="t-fee">Fee</th></tr></thead>
        <tbody>
          ${c.CONSULTATIONS.map(r => `<tr><th scope="row">${t(r.name)}</th><td class="t-time num">${r.mins ? r.mins + " min" : ""}</td><td class="t-fee num">${t(r.price)}</td></tr>`).join("\n          ")}
        </tbody>
      </table>
      <p class="fine">${t(T.BOOK_PRICES_NOTE)}</p>
    </div>
  </section>

  <section class="sec band areas-sec">
    <div class="container">
      <div class="grid schedule-head">
        <h2 class="cols-1-7">${t(T.CATS_HEADING)}</h2>
        <p class="lead cols-8-12">${t(T.CATS_SUB)}</p>
      </div>
      <ol class="areas-ol">
        ${cats.map((k, i) => `<li><a href="${u("/treatments/" + k.id + "/")}"><span class="n num">${String(i + 1).padStart(2, "0")}</span><span class="name">${t(k.name)}</span><span class="count num">${nTreat(of(k.id).length)}</span><span class="note">${t(c.CATEGORY_BLURBS[k.id])}</span></a></li>`).join("\n        ")}
      </ol>
    </div>
  </section>

  <section class="sec steps-sec">
    <div class="container">
      <h2>${t(T.BOOK_HEADING)}</h2>
      <ol class="steps">
        ${T.BOOK_STEPS.map((s, i) => `<li><span class="n num">${i + 1}</span><strong>${t(s[0])}</strong><span>${t(s[1])}</span></li>`).join("\n        ")}
      </ol>
    </div>
  </section>

  <section class="sec band team-sec">
    <div class="container">
      <div class="grid schedule-head">
        <h2 class="cols-1-7">${t(K.teamHead)}</h2>
        <p class="lead cols-8-12">${t(K.teamLead)}</p>
      </div>
      <ul class="roster">
        ${c.TEAM.map(m => `<li><span class="who">${t(m.name)}</span><span class="role">${t(m.role)}</span></li>`).join("\n        ")}
      </ul>
    </div>
  </section>

  <section class="sec">
    <div class="container grid">
      <div class="cols-1-7 head-block">
        <h2>${t(T.ABOUT_HEADING)}</h2>
        <p class="lead">${t(c.ABOUT_INTRO)}</p>
        <p><a class="link" href="${u("/about/")}">About the clinic</a></p>
      </div>
      <dl class="cols-8-12 figures">
        ${facts.map(f => `<div><dt>${t(f[0])}</dt><dd class="num">${t(f[1])}</dd></div>`).join("\n        ")}
      </dl>
    </div>
  </section>

  ${signup(x, { cls: "sec band" })}
  ${visit(x, { title: T.VISIT_HEADING })}
  ${closeBand()}
</main>
${footer()}`;
}

module.exports = { look, copy, home };

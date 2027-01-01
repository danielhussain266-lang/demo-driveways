// Authentic Aesthetics, redesigned: a soft, calm skin clinic. Centred and unhurried: a serif headline,
// the clinic's own room in an arch, the awards straight after it, and six areas as quiet cards.
const { signup, visit } = require("../_shared.js");

const look = {
  theme: "authentic", css: "authentic-aesthetics.css", schemaType: "HealthAndBeautyBusiness", colourSwitch: false,
  logo: { w: 135, h: 76, fw: 142, fh: 80 },
  fontLinks: `  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600&amp;family=Jost:wght@400;500&amp;display=swap" rel="stylesheet" />`,
};

function copy(c) {
  const T = c.TEXT;
  return {
    place: "Kenilworth", owner: "the clinic",
    navBook: ["Book", " a consultation"], bookLabel: T.HERO_CTA,
    closeHead: "Start with a consultation", closeText: "Book a skincare consultation, or ask for a call back. There is no hard sell.",
    footerLine: "Skin clinic on Kenilworth High Street.",
    treatmentsLead: "Six areas of skin care, each with clear pricing. Choose one, or search the full list.",
    searchHint: "For example peel, facial or mole",
    bookDescription: `Book a consultation at ${c.BUSINESS_NAME}, Kenilworth. ${T.BOOK_HERO_TEXT}`,
    bookTitle: "Book a consultation", bookLead: T.BOOK_HERO_TEXT,
    pricesTitle: T.PRICE_PANEL_TITLE, pricesNote: T.BOOK_PRICES_NOTE,
    aboutTitle: T.ABOUT_HEADING, aboutImage: c.ABOUT_IMAGE, aboutAlt: T.ABOUT_IMG_ALT,
    teamHead: "Meet the team", teamLead: T.TEAM_SUB,
    contactLead: "Call or text the clinic, book online, or ask for a call back. Open six days a week, with late evenings.",
    fineFrom: "Prices as listed on the clinic\u2019s pricing pages.",
  };
}

function home(x) {
  const { c, K, t, esc, u, data, cats, of, nTreat, head, header, footer, closeBand } = x;
  const T = c.TEXT, a = c.ASSURANCE;
  return head({ title: c.META_TITLE, description: c.META_DESCRIPTION, canonical: "/" }) + `
${header("/")}
<main id="main">
  <section class="hero">
    <div class="container hero-stack">
      <h1>${t(c.HERO_HEADLINE)}</h1>
      <p class="lead">Results-driven treatments, with clear pricing and no hard sell.</p>
      <div class="actions">
        <a class="btn" href="${u("/book/")}">${t(T.HERO_CTA)}</a>
        <a class="link" href="${u("/treatments/")}">See every treatment</a>
      </div>
      <figure class="arch">
        <img src="${u(c.HERO_IMAGE)}" alt="A treatment room at Authentic Aesthetics, with a treatment bed, tall windows and skin equipment" width="1800" height="1200" fetchpriority="high" />
      </figure>
    </div>
  </section>

  ${a ? `<section class="sec awards" id="trust">
    <div class="container awards-inner">
      <h2>${t(a.HEADING + " " + a.HEADING_EM)}</h2>
      <p class="lead">${t(a.TEXT)}</p>
      <ul class="logos" aria-label="Awards">
        ${a.LOGOS.map(l => `<li><img src="${u(l.src)}" alt="${esc(l.alt)}" loading="lazy" width="236" height="120" /></li>`).join("\n        ")}
      </ul>
      ${c.DEMO_NOTICE ? `<p class="fine">Draft: the awards are taken from the clinic\u2019s current website, and the clinic must confirm them.</p>` : ""}
    </div>
  </section>` : ""}

  <section class="sec band areas-sec">
    <div class="container">
      <div class="centre-head">
        <h2>${t(T.CATS_HEADING)}</h2>
        <p class="lead">${t(T.CATS_SUB)}</p>
      </div>
      <ul class="cards">
        ${cats.map(k => `<li><a href="${u("/treatments/" + k.id + "/")}"><span class="name">${t(k.name)}</span><span class="note">${t(c.CATEGORY_BLURBS[k.id])}</span><span class="count num">${nTreat(of(k.id).length)}</span></a></li>`).join("\n        ")}
      </ul>
    </div>
  </section>

  <section class="sec steps-sec">
    <div class="container">
      <div class="centre-head">
        <h2>${t(T.BOOK_HEADING)}</h2>
        <p class="lead">${t(T.BOOK_LEAD)}</p>
      </div>
      <ol class="steps">
        ${T.BOOK_STEPS.map((s, i) => `<li><span class="n num">${i + 1}</span><strong>${t(s[0])}</strong><span>${t(s[1])}</span></li>`).join("\n        ")}
      </ol>
    </div>
  </section>

  <section class="sec band popular">
    <div class="container grid">
      <div class="cols-1-5 head-block">
        <h2>${t(T.PRICE_PANEL_TITLE)}</h2>
        <p class="lead">Clear prices, listed up front.</p>
        <p><a class="btn btn-line" href="${u("/treatments/")}">${t(T.PRICE_PANEL_LINK)}</a></p>
      </div>
      <div class="cols-7-12">${x.consultRows(c.CONSULTATIONS)}
        <p class="fine">${t(T.PRICES_FOOT)}</p></div>
    </div>
  </section>

  <section class="sec">
    <div class="container grid" style="align-items:start">
      <div class="cols-1-5 head-block"><h2>${t(K.teamHead)}</h2>
        <ul class="team-list">
          ${c.TEAM.map(m => `<li><span class="who">${t(m.name)}</span><span class="role">${t(m.role)}</span></li>`).join("\n          ")}
        </ul>
      </div>
      <div class="cols-7-12 head-block"><h2>Opening hours</h2>
        <dl class="hours">
          ${c.HOURS.map(h => `<div><dt>${t(h[0])}</dt><dd class="num">${t(h[1])}</dd></div>`).join("\n          ")}
        </dl>
        <p class="fine">${t(c.PHONE_NOTE)}</p>
      </div>
    </div>
  </section>

  ${signup(x, { cls: "sec band" })}
  ${visit(x, { title: T.VISIT_HEADING })}
  ${closeBand()}
</main>
${footer()}`;
}

module.exports = { look, copy, home };

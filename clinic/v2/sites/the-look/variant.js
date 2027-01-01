// The Look Beauty and Laser Clinic, redesigned: a busy, friendly salon in a shopping centre. Bold and
// photo-led: a plum header and hero, the price board set large, eight treatment tiles with pictures.
const { signup, visit } = require("../_shared.js");

const look = {
  theme: "look", css: "the-look.css", schemaType: "HealthAndBeautyBusiness", colourSwitch: false,
  logo: { w: 118, h: 52, fw: 118, fh: 52 },
  fontLinks: `  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700&amp;family=Figtree:wght@400;700&amp;display=swap" rel="stylesheet" />`,
};

function copy(c) {
  const T = c.TEXT;
  return {
    place: "Wolverhampton", owner: "the salon",
    navBook: ["Book", " an appointment"], bookLabel: T.HERO_CTA,
    closeHead: "Ready when you are", closeText: T.CTA_TEXT,
    footerLine: "Laser, beauty, nails and hair in the Mander Centre, Wolverhampton. Open 7 days a week.",
    treatmentsLead: "Every price is listed. Choose an area, or search the full list.",
    searchHint: "For example laser, gel or brows",
    bookDescription: `Book an appointment at ${c.BUSINESS_NAME}, Wolverhampton. ${T.BOOK_HERO_TEXT}`,
    bookTitle: T.HERO_CTA, bookLead: T.BOOK_HERO_TEXT,
    pricesTitle: T.PRICE_PANEL_TITLE, pricesNote: T.BOOK_PRICES_NOTE,
    aboutTitle: T.ABOUT_HEADING, aboutImage: c.ABOUT_IMAGE, aboutAlt: T.ABOUT_IMG_ALT,
    contactLead: "Pop in, call, message us on WhatsApp, or ask for a call back. Open 7 days a week, including bank holidays.",
    fineFrom: "Prices as listed on the salon\u2019s price list.",
  };
}

function home(x) {
  const { c, K, t, esc, u, data, cats, of, nTreat, head, header, footer, closeBand } = x;
  const T = c.TEXT;
  const half = Math.ceil(c.CONSULTATIONS.length / 2);
  const board = (list) => `<ul class="board">
          ${list.map(r => `<li><span class="what">${t(r.name)}</span><span class="cost num">${t(r.price)}</span></li>`).join("\n          ")}
        </ul>`;
  return head({ title: c.META_TITLE, description: c.META_DESCRIPTION, canonical: "/" }) + `
${header("/")}
<main id="main">
  <section class="hero">
    <div class="container grid hero-grid">
      <div class="hero-copy cols-1-6">
        <h1>${t(c.HERO_HEADLINE)}</h1>
        <p class="lead">Open 7 days a week, including bank holidays.</p>
        <div class="actions">
          <a class="btn" href="${u("/book/")}">${t(T.HERO_CTA)}</a>
          <a class="link" href="${u("/treatments/")}">See every price</a>
        </div>
      </div>
      <figure class="hero-photo cols-7-12">
        <img src="${u(c.HERO_IMAGE)}" alt="A model with styled hair, make-up and painted nails" width="1600" height="1600" fetchpriority="high" />
      </figure>
    </div>
  </section>

  <section class="sec boards" id="prices">
    <div class="container">
      <div class="grid board-head">
        <h2 class="cols-1-7">${t(T.PRICE_PANEL_TITLE)}</h2>
        <p class="lead cols-8-12">A few favourites. The full list has every price.</p>
      </div>
      <div class="board-cols">
        ${board(c.CONSULTATIONS.slice(0, half))}
        ${board(c.CONSULTATIONS.slice(half))}
      </div>
      <p class="rows-foot"><a class="btn" href="${u("/treatments/")}">${t(T.PRICE_PANEL_LINK)}</a></p>
    </div>
  </section>

  <section class="sec tiles-sec">
    <div class="container">
      <div class="grid board-head">
        <h2 class="cols-1-7">${t(T.CATS_HEADING)}</h2>
        <p class="lead cols-8-12">${t(T.CATS_SUB)}</p>
      </div>
      <ul class="tiles">
        ${cats.map(k => `<li><a href="${u("/treatments/" + k.id + "/")}"><img src="${u(c.CATEGORY_IMAGES[k.id])}" alt="" width="640" height="480" loading="lazy" /><span class="name">${t(k.name)}</span><span class="note">${t(c.CATEGORY_BLURBS[k.id])}</span><span class="count num">${nTreat(of(k.id).length)}</span></a></li>`).join("\n        ")}
      </ul>
    </div>
  </section>

  <section class="sec band-plum about-sec">
    <div class="container grid">
      <figure class="cols-1-6 shop"><img src="${u(c.ABOUT_IMAGE)}" alt="${esc(T.ABOUT_IMG_ALT)}" width="1200" height="900" loading="lazy" /></figure>
      <div class="cols-7-12 head-block">
        <h2>${t(T.ABOUT_HEADING)}</h2>
        <p class="lead">${t(c.ABOUT_INTRO)}</p>
        <p><a class="btn btn-pink" href="${u("/about/")}">About the salon</a></p>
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

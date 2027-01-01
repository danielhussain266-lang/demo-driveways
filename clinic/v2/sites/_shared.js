// Sections every redesigned clinic home page uses in its own layout: the email sign-up and the visit block.
// The markup is the same; each site's stylesheet decides how it looks.

function signup({ c, t, esc }, { cls = "sec band", wrap = "grid", head = "cols-1-5 head-block", form = "cols-7-12 form" } = {}) {
  const e = c.EMAIL_SIGNUP;
  if (!e) return "";
  return `<section class="${cls}" id="signup">
    <div class="container ${wrap}">
      <div class="${head}"><h2>${t(e.HEADING)}</h2><p class="lead">${t(e.TEXT)}</p></div>
      <form class="${form}" id="signup-form" novalidate${e.ACTION ? ` action="${esc(e.ACTION)}" method="post"` : ""}>
        <div class="field"><label for="s-email">Email address</label><input type="email" id="s-email" name="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required /></div>
        <label class="check"><input type="checkbox" id="s-consent" name="consent" required /> <span>${t(e.CONSENT)}</span></label>
        <div class="actions"><button type="submit" class="btn">Sign up</button></div>
        <p class="status" id="signup-status" role="status" hidden></p>
        <p class="fine">We\u2019ll only use your email to send the updates you asked for.${c.DEMO_NOTICE && !e.ACTION ? " Draft: this form does not send or store anything yet." : ""}</p>
      </form>
    </div>
  </section>`;
}

function visit({ c, t, esc, mapEmbed }, { title, cls = "sec" } = {}) {
  return `<section class="${cls}" id="visit">
    <div class="container grid">
      <div class="cols-1-5 head-block">
        <h2>${t(title)}</h2>
        <dl class="facts" style="margin-top:var(--space-lg)">
          <div><dt>Address</dt><dd>${c.ADDRESS_LINES.map(esc).join(", ")}</dd></div>
          <div><dt>Phone</dt><dd><a href="tel:${esc(c.PHONE_HREF)}">${esc(c.PHONE)}</a>${c.PHONE_NOTE ? `<br />${t(c.PHONE_NOTE)}` : ""}</dd></div>
          ${c.EMAIL ? `<div><dt>Email</dt><dd><a href="mailto:${esc(c.EMAIL)}">${esc(c.EMAIL)}</a></dd></div>` : ""}
          ${(c.HOURS || []).length ? `<div><dt>Opening hours</dt><dd>${c.HOURS.map(h => `${t(h[0])}: ${t(h[1])}`).join("<br />")}</dd></div>` : ""}
        </dl>
      </div>
      <div class="cols-6-12">${mapEmbed()}</div>
    </div>
  </section>`;
}

const gbp = (s) => s;
module.exports = { signup, visit, gbp };

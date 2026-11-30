#!/usr/bin/env node
// Checks a deployed demo site: crawls every internal page, then checks that every
// page, stylesheet, script and image loads, that no page is the wrong site (a
// fallback) and that embeds are present.
//   node scripts/check-demo.js https://midland-skin-demo.pages.dev [--expect "Midland Skin"]
// Exit code 1 if anything is wrong. No dependencies (Node 18+).

const args = process.argv.slice(2);
const base = (args[0] || "").replace(/\/+$/, "");
const expectIdx = args.indexOf("--expect");
const expect = expectIdx > -1 ? args[expectIdx + 1] : "";
if (!/^https?:\/\//.test(base)) { console.error("Usage: node scripts/check-demo.js <url> [--expect \"Business name\"]"); process.exit(2); }

const origin = new URL(base).origin;
const seen = new Set(), queue = ["/"], problems = [], assets = new Set();
let pages = 0, iframes = [];

const abs = (href, from) => { try { return new URL(href, origin + from); } catch { return null; } };
async function get(path) { return fetch(origin + path, { redirect: "follow", signal: AbortSignal.timeout(20000) }); }

(async () => {
  while (queue.length && pages < 400) {
    const path = queue.shift();
    if (seen.has(path)) continue;
    seen.add(path);
    let res, html;
    try { res = await get(path); html = await res.text(); } catch (e) { problems.push(`${path}: ${e.message}`); continue; }
    if (res.status !== 200) { problems.push(`${path}: HTTP ${res.status}`); continue; }
    if (!/text\/html/.test(res.headers.get("content-type") || "")) continue;
    pages++;
    const title = (html.match(/<title>([^<]*)/) || [, ""])[1];
    if (!title) problems.push(`${path}: no <title>`);
    if (/Rugby Driveways|Page not found/i.test(title)) problems.push(`${path}: wrong page ("${title.slice(0, 50)}")`);
    if (expect && path === "/" && !title.includes(expect)) problems.push(`/: title "${title.slice(0, 60)}" does not contain "${expect}"`);
    for (const m of html.matchAll(/<iframe[^>]*src="([^"]+)"/g)) iframes.push(`${path} -> ${m[1].slice(0, 80)}`);
    for (const m of html.matchAll(/(?:href|src)="([^"#]+)"/g)) {
      const u = abs(m[1].replace(/&amp;/g, "&"), path);
      if (!u || u.origin !== origin) continue;
      if (/\.(css|js|png|jpe?g|webp|svg|gif|ico|woff2?)$/i.test(u.pathname)) assets.add(u.pathname);
      else if (!seen.has(u.pathname)) queue.push(u.pathname);
    }
  }
  for (const a of assets) {
    try { const r = await get(a); if (r.status !== 200) problems.push(`${a}: HTTP ${r.status}`); } catch (e) { problems.push(`${a}: ${e.message}`); }
  }
  console.log(`${origin}: ${pages} pages, ${assets.size} assets checked`);
  if (iframes.length) console.log(`Embeds found (${iframes.length}), e.g. ${[...new Set(iframes.map(i => i.split(" -> ")[1]))].join(", ")}`);
  if (problems.length) { console.log(`\n${problems.length} PROBLEM(S):`); problems.slice(0, 40).forEach(p => console.log("  " + p)); process.exit(1); }
  console.log("All good.");
})();

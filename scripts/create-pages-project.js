#!/usr/bin/env node
// Creates a Cloudflare Pages project for a clinic demo, connected to this repo,
// then starts its first build. Needs a Cloudflare API token with
// Account > Cloudflare Pages > Edit and Account > Account Settings > Read.
//
//   CLOUDFLARE_API_TOKEN=xxxx node scripts/create-pages-project.js midland-skin-demo midland-skin
//   (project name, then the folder name under clinic/sites/)
//
// The Cloudflare GitHub app must already be connected to the repo (it is, because
// the other demos use it). No dependencies (Node 18+).

const [name, site] = process.argv.slice(2);
const token = process.env.CLOUDFLARE_API_TOKEN;
const OWNER = "danielhussain266-lang", REPO = "demo-driveways";
if (!name || !site || !token) { console.error("Usage: CLOUDFLARE_API_TOKEN=... node scripts/create-pages-project.js <project-name> <site-folder>"); process.exit(2); }
if (!require("fs").existsSync(require("path").join(__dirname, "..", "clinic", "sites", site))) { console.error(`No folder clinic/sites/${site}`); process.exit(2); }

const api = "https://api.cloudflare.com/client/v4";
const call = async (path, opts = {}) => {
  const res = await fetch(api + path, { ...opts, headers: { Authorization: `Bearer ${token}`, ...(opts.headers || {}) } });
  const body = await res.json().catch(() => ({}));
  if (!body.success) throw new Error(`${opts.method || "GET"} ${path}: ${JSON.stringify(body.errors || body).slice(0, 300)}`);
  return body.result;
};

(async () => {
  const accounts = await call("/accounts");
  if (accounts.length !== 1) throw new Error(`Expected one account, found ${accounts.length}: ${accounts.map(a => a.name).join(", ")}`);
  const id = accounts[0].id;
  const project = await call(`/accounts/${id}/pages/projects`, {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name, production_branch: "main",
      build_config: { build_command: `node build.js clinic ${site}`, destination_dir: "dist", root_dir: "" },
      source: { type: "github", config: { owner: OWNER, repo_name: REPO, production_branch: "main", pr_comments_enabled: false, deployments_enabled: true, production_deployments_enabled: true, preview_deployment_setting: "none" } },
    }),
  });
  console.log(`Created project ${project.name}: https://${project.subdomain}`);
  const form = new FormData(); form.append("branch", "main");
  await call(`/accounts/${id}/pages/projects/${name}/deployments`, { method: "POST", body: form });
  console.log("First build started. Check it with:  node scripts/check-demo.js https://" + project.subdomain);
})().catch(e => { console.error("Failed:", e.message); process.exit(1); });

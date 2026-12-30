import { readFileSync, writeFileSync } from "node:fs";

const path = "verification/app-shell/";
const { cases } = JSON.parse(readFileSync(path + "paths.json", "utf8"));
const rows = readFileSync(path + "ledger.csv", "utf8").trim().split(/\r?\n/).slice(1).map(line =>
  [...line.matchAll(/"((?:[^"]|"")*)"(?:,|$)/g)].map(m=>m[1].replaceAll('""','"')));
const plan = JSON.parse(readFileSync("planning/inventory/P235-app-shell.json","utf8")).cases;
if (rows.length !== plan.length || rows.some((r,i)=>r.length !== 7 || r[0] !== plan[i][0]))
  throw Error("App Shell ledger differs from inventory");
const known = new Set(rows.map(r=>r[0]));
if (new Set(cases.map(c=>c.id)).size !== cases.length || cases.some(c=>c.parent && !known.has(c.parent)))
  throw Error("Check App Shell path IDs");
const html = readFileSync("app-shell-report.html","utf8");
writeFileSync("app-shell-checks.html", html.replace("<!--evidence-->", () =>
  '<script type="application/json" id="evidence">'+
  JSON.stringify({cases,rows}).replaceAll("<","\\u003c")+'</script>'));

import { rolldown } from "rolldown";
import "./app-shell-report.mjs";
import { resolve } from "node:path";
import {
  existsSync,
  readFileSync as read,
  writeFileSync as write,
} from "node:fs";
const bundle = await rolldown({
  input: "main.tsx",
  platform: "browser",
  resolve: { modules: [resolve("node_modules"), "node_modules"] },
  transform: {
    jsx: { runtime: "automatic" },
    define: {
      __AUDIT__: JSON.stringify(
        existsSync("interactions.html") || process.argv.includes("--with-audit"),
      ),
      "process.env.NODE_ENV": '"production"',
    },
  },
});
const { output } = await bundle.generate({ format: "iife", minify: true });
await bundle.close();
const font = read(
  "node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
).toString("base64");
const notes = [
  "./affectui-source/LICENSE",
  "node_modules/react/LICENSE",
  "node_modules/react-dom/LICENSE",
  "node_modules/scheduler/LICENSE",
  "node_modules/@fontsource-variable/inter/LICENSE",
  "node_modules/@hugeicons/core-free-icons/LICENSE.md",
  "node_modules/@hugeicons/react/LICENSE.md",
  "node_modules/simple-icons/LICENSE.md",
  "node_modules/world-atlas/LICENSE",
  "node_modules/topojson-client/LICENSE",
]
  .map((file) => read(file, "utf8"))
  .join("\n");
write(
  "index.html",
  '<!doctype html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>affectUI · UI 갤러리</title><style>@font-face{font-family:Inter;src:url(data:font/woff2;base64,' +
    font +
    ') format("woff2");font-weight:100 900}' +
    read("gallery.css", "utf8") +
    read("agents-first.css", "utf8") +
    read("agents-finder.css", "utf8") +
    read("agents-trace.css", "utf8") +
    read("agents-status.css", "utf8") +
    read("agents-handoff.css", "utf8") +
    read("agents-lanes.css", "utf8") +
    read("agents-map.css", "utf8") +
    read("agents-work.css", "utf8") +
    read("agents-pacing.css", "utf8") +
    read("agents-final.css", "utf8") +
    read("blocks-head.css", "utf8") +
    read("blocks-charts.css", "utf8") +
    read("blocks-tail.css", "utf8") +
    read("blocks-inspector.css", "utf8") +
    read("token-tools.css", "utf8") +
    read("threat-model.css", "utf8") +
    read("examples/review-cards.css", "utf8") +
    read("examples/decision-demos.css", "utf8") +
    read("examples/experiment-widgets.css", "utf8") +
    read("examples/integration-widgets.css", "utf8") +
    read("examples/scenes.css", "utf8") +
    read("examples/voices.css", "utf8") +
    read("examples/motion-views.css", "utf8") +
    read("examples/final-widgets.css", "utf8") +
    read("examples/context-widgets.css", "utf8") +
    read("examples/agent-widgets.css", "utf8") +
    read("examples/card-flows.css", "utf8") +
    read("agent-dashboards.css", "utf8") +
    read("agent-controls.css", "utf8") +
    read("office.css","utf8") +
    read("agent-planning.css","utf8") +
    read("chat-workspace.css", "utf8") +
    read("agent-runs.css", "utf8") +
    read("inspectors.css", "utf8") +
    read("operations.css", "utf8") +
    read("memory-tasks.css", "utf8") +
    read("tasks.css", "utf8") +
    read("inbox.css", "utf8") +
    read("getting-started.css","utf8") +
    read("flow-settings.css","utf8") +
    read("analytics.css","utf8") +
    read("review-demos.css","utf8") +
    read("rewind.css","utf8") +
    read("schedule.css","utf8") +
    read("progress-demos.css","utf8") +
    read("usage.css","utf8") +
    read("steps.css","utf8") +
    read("planner.css","utf8") +
    read("prompt-tools.css","utf8") +
    read("run-demos.css","utf8") +
    read("model-lab.css","utf8") +
    read("outreach.css","utf8") +
    read("recall.css","utf8") +
    read("merge-queue.css","utf8") +
    read("onboarding.css", "utf8") +
    read("worklists.css", "utf8") +
    read("review.css", "utf8") +
    read("team-flows.css", "utf8") +
    '</style><body><div id="root"></div><script type="text/plain" id="licenses">' +
    notes +
    "</script><script>" +
    output[0].code.replace(/<\/script/gi, "<\\/script") +
    "</script></body></html>",
);

const fs = require("fs");
const names =
  "Claude GitHub Linear Notion Gmail Figma Google Gemini Meta DeepSeek Anthropic Mistral Stripe Vercel Drive HubSpot Asana Supabase Zoom Calendar Dropbox Airtable Discord Trello Zapier Perplexity Ollama".split(
    " ",
  );
const icons = names.map((n, i) => [
  n,
  fs
    .readFileSync(
      "node_modules/simple-icons/icons/" +
        ({
          Gemini: "googlegemini",
          Drive: "googledrive",
          Mistral: "mistralai",
          Calendar: "googlecalendar",
        }[n] || n.toLowerCase()) +
        ".svg",
      "utf8",
    )
    .match(/ d="([^"]+)"/)[1],
  "dc7852 - 645be3 - e74b41 f26d52 4085ec 687afe 0079fa 4376ff - fa7019 6554fe - 17b477 ff784a ff4575 2db685 348aff 478cf2 0061ff ffbf00 5865f2 1179d8 ff4f00 158b8b -".split(
    " ",
  )[i],
]);
const atlas = require("world-atlas/countries-110m.json");
const polys = require("topojson-client")
  .feature(atlas, atlas.objects.countries)
  .features.filter((f) => f.id !== "010")
  .map((f) => {
    const cs =
      f.geometry.type === "Polygon"
        ? [f.geometry.coordinates]
        : f.geometry.coordinates;
    const outline = cs
      .map((r) =>
        r
          .map((s) => {
            const positive = s.filter((p) => p[0] > 0).length > s.length / 2;
            const seam = s.some(([x]) => Math.abs(x) > 175);
            return (
              "M" +
              s
                .map(
                  ([x, y]) =>
                    Math.round(
                      (180 +
                        (seam && Math.abs(x) > 150 && positive !== x > 0
                          ? positive
                            ? x + 360
                            : x - 360
                          : x)) *
                        2,
                    ) +
                    "," +
                    Math.round((85 - y) * 2),
                )
                .join(" ") +
              "Z"
            );
          })
          .join(""),
      )
      .join("");
    const [x, y] = cs[0][0][0];
    const reg = [
      124, 840, 484, 304, 188, 192, 320, 332, 340, 558, 591, 214, 84, 222, 388,
      630,
    ].includes(+f.id)
      ? 0
      : x < -32
        ? 1
        : [643, 398, 792].includes(+f.id)
          ? 4
          : [250, 826, 620].includes(+f.id)
            ? 2
            : x < 43 && y > 35
              ? 2
              : x < 53 &&
                  y < 36 &&
                  ![682, 887, 512, 368, 760, 376, 400, 364, 784, 634].includes(
                    +f.id,
                  )
                ? 3
                : x > 110 && y < 0
                  ? 5
                  : 4;
    return [f.properties.name, reg, outline];
  });
const output =
  "export const icons=" +
  JSON.stringify(icons) +
  ";export const countries=" +
  JSON.stringify(polys) +
  ";";
if (process.argv.includes("--check")) {
  if (fs.readFileSync("assets.ts", "utf8") !== output) {
    throw Error("assets.ts differs from the locked icon and map data");
  }
  console.log("Icon and map sources reproduce assets.ts");
} else {
  fs.writeFileSync("assets.ts", output);
}

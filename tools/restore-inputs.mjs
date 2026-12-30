import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import {
  createReadStream,
  lstatSync,
  mkdirSync,
  readFileSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";
import { unzipSync } from "fflate";

const archive = "planning/planning-inputs-20261230.zip";
const output = "artifacts/planning-inputs";
const catalog = JSON.parse(readFileSync("catalog.json", "utf8"));
const criteria = JSON.parse(readFileSync("planning/criteria.json", "utf8"));
const hash = (bytes) => createHash("sha256").update(bytes).digest("hex");
const zip = readFileSync(archive);
assert.equal(
  hash(zip),
  "2d36d69f1cfc5b11b6815d878e23117d59d10cdd158f818223830bc1d3805ae2",
  "Unexpected planning archive. Check the Git checkout.",
);
const entries = unzipSync(zip);
const names = ["interaction-data.json"];
assert.equal(catalog.length, 266);
assert.equal(
  hash(entries[names[0]]),
  criteria.sha256.toLowerCase(),
  "Interaction record differs from the plan",
);
const decoder = new TextDecoder("utf-8", { fatal: true });
for (const group of ["key-ref", "menus-ref"]) {
  for (const [i, item] of catalog.entries()) {
    const name = group + "/" + i + ".json";
    assert(entries[name], "Missing " + name);
    const record = JSON.parse(decoder.decode(entries[name]));
    assert(
      record.i === i && record.id === item.key,
      "Catalog mismatch in " + name,
    );
    names.push(name);
  }
}
assert.equal(Object.keys(entries).length, names.length);

for (const dir of [
  "artifacts",
  output,
  join(output, "key-ref"),
  join(output, "menus-ref"),
]) {
  if (!lstatSync(dir, { throwIfNoEntry: false })) mkdirSync(dir);
  assert(
    lstatSync(dir).isDirectory(),
    "Expected a directory, not a link: " + dir,
  );
}
let restored = 0;
for (const name of names) {
  const target = join(output, name);
  const bytes = entries[name];
  const existing = lstatSync(target, { throwIfNoEntry: false });
  if (!existing) {
    writeFileSync(target, bytes, { flag: "wx" });
    restored++;
  } else {
    assert(existing.isFile(), "Expected a regular file: " + target);
  }
  const disk = createHash("sha256");
  for await (const chunk of createReadStream(target)) disk.update(chunk);
  assert.equal(
    disk.digest("hex"),
    hash(bytes),
    "Local copy differs. Back it up and move it out of the way before retrying: " +
      target,
  );
}
console.log(
  "Verified " +
    names.length +
    " historical records in " +
    output +
    " (" +
    restored +
    " restored)",
);

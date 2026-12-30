import { isBuiltin } from "node:module";
import { readFileSync, existsSync, globSync } from "node:fs";
import { dirname, resolve } from "node:path";
import assert from "node:assert/strict";

const read = (file) => JSON.parse(readFileSync(file, "utf8"));
const manifest = read("package.json");
const lock = read("package-lock.json").packages;
const declared = new Set();
console.log(process.platform, process.arch, process.version);
for (const group of ["dependencies", "devDependencies"]) {
  assert.deepEqual(
    manifest[group],
    lock[""][group],
    group + " differs from package-lock.json",
  );
  for (const name of Object.keys(manifest[group])) {
    const dir = "node_modules/" + name;
    const expected = lock[dir]?.version;
    const file = dir + "/package.json";
    assert(
      expected && existsSync(file),
      name + " missing. Run npm ci --include=dev --include=optional",
    );
    assert.equal(
      read(file).version,
      expected,
      name + " version differs from lockfile",
    );
    declared.add(name);
  }
}
const { parseSync, Visitor } = await import("rolldown/utils");
const files = globSync([
  "*.{ts,tsx,cjs,mjs}",
  "{tools,examples,affectui-source}/**/*.{js,ts,tsx,cjs,mjs}",
]);
const packages = new Set();
for (const file of files) {
  const source = readFileSync(file, "utf8");
  const parsed = parseSync(file, source);
  assert.equal(
    parsed.errors.length,
    0,
    file + ": " + parsed.errors[0]?.message,
  );
  function check(spec) {
    assert.equal(
      typeof spec,
      "string",
      file + " has a nonliteral module reference to review",
    );
    if (isBuiltin(spec)) return;
    if (spec.startsWith(".")) {
      const base = resolve(dirname(file), spec);
      assert(
        ["", ".tsx", ".ts", ".js", ".json"].some((ext) =>
          existsSync(base + ext),
        ),
        file + " missing " + spec,
      );
      return;
    }
    const name = spec
      .split("/")
      .slice(0, spec.startsWith("@") ? 2 : 1)
      .join("/");
    assert(declared.has(name), file + " uses undeclared " + name);
    packages.add(name);
  }
  for (const entry of parsed.module.staticImports)
    check(entry.moduleRequest.value);
  for (const exp of parsed.module.staticExports) {
    for (const entry of exp.entries)
      if (entry.moduleRequest) check(entry.moduleRequest.value);
  }
  if (parsed.module.dynamicImports.length || /\brequire\s*\(/.test(source)) {
    new Visitor({
      CallExpression(node) {
        if (node.callee.name === "require") check(node.arguments[0]?.value);
      },
      ImportExpression(node) {
        check(node.source.value);
      },
    }).visit(parsed.program);
  }
}
console.log(
  files.length,
  "source files,",
  declared.size,
  "locked direct packages. Imported:",
  [...packages].sort().join(", "),
);
const catalog = read("catalog.json");
const plans = globSync("planning/inventory/*.json");
assert.equal(catalog.length, 266);
assert.equal(plans.length, catalog.length);
const seen = new Set();
for (const file of plans) {
  const { meta } = read(file);
  assert(
    !seen.has(meta.i) && catalog[meta.i]?.key === meta.key,
    "Check inventory " + file,
  );
  seen.add(meta.i);
}
console.log(seen.size, "catalog keys matched to plans");

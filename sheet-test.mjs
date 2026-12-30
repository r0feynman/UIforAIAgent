import assert from "node:assert/strict";
import {
  blankCell,
  calculator,
  expand,
  jump,
  parseAddress,
  reshape,
} from "./sheet.mjs";

const rows = Array.from({ length: 10 }, () =>
  Array.from({ length: 6 }, blankCell),
);
for (const [i, value] of [1200, 800, 300, 2500].entries())
  rows[i + 1][1].text = String(value);
rows[1][2].text = "6";
rows[1][3].text = "=B2*C2";
rows[5][1].text = "=SUM(B2:B5)";
function check(expression, expected) {
  rows[1][4].text = "=" + expression;
  assert.equal(calculator(rows).display(1, 4), expected, expression);
}
for (const [expression, value] of Object.entries({
  "B2*C2+2": "7,202",
  "1/0": "#DIV/0!",
  "B2/0": "#DIV/0!",
  "1+2*3": "7",
  "(1+2)*3": "9",
  "AVERAGE(B2:B5)": "1,200",
  "SUM(B2:B5)": "4,800",
  "MAX(B2:B5)": "2,500",
  "B2+C2*2": "1,212",
  ZZ99: "0",
  "1+": "#NAME?",
  "SUM(": "#NAME?",
  E2: "#REF!",
}))
  check(expression, value);
assert.deepEqual(parseAddress(" b2:c3 "), [
  [1, 1],
  [2, 2],
]);
assert.deepEqual(jump(rows, [1, 1], 1, 0), [5, 1]);
assert.equal(parseAddress("$A$2"), null);
reshape(rows, 0, 2, true);
assert.equal(rows[6][1].text, "=SUM(B2:B6)");
assert.equal(calculator(rows).number(6, 1), 4800);
reshape(rows, 0, 3, false);
assert.equal(calculator(rows).number(5, 1), 4000);
reshape(rows, 1, 1, true);
assert.equal(rows[1][4].text, "=C2*D2");
assert.equal(calculator(rows).number(1, 4), 7200);
reshape(rows, 1, 2, false);
assert.equal(calculator(rows).display(1, 3), "#REF!");
rows[9][5].text = "77";
expand(rows);
assert.deepEqual([rows.length, rows[0].length], [14, 8]);
console.log("Sheet model checks passed");

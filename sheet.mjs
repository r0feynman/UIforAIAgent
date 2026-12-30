// A small spreadsheet model for the workspace preview. Coordinates are zero-based.
export function sheetCol(n) {
  let s = "";
  for (n++; n > 0; n = Math.floor((n - 1) / 26))
    s = String.fromCharCode(65 + ((n - 1) % 26)) + s;
  return s;
}
export const cellName = (r, c) => sheetCol(c) + (r + 1);
export const blankCell = () => ({ text: "", fmt: "General", bold: false });

export function parseAddress(input) {
  const parts = input.trim().toUpperCase().split(":");
  if (parts.length > 2) return null;
  const cells = parts.map((part) => {
    const m = /^([A-Z]+)(\d+)$/.exec(part);
    if (!m) return null;
    return [
      Number(m[2]) - 1,
      [...m[1]].reduce((i, c) => i * 26 + c.charCodeAt(0) - 64, 0) - 1,
    ];
  });
  return cells.every(Boolean) ? cells : null;
}

export function clampCell(rows, [r, c]) {
  return [
    Math.min(rows.length - 1, Math.max(0, r)),
    Math.min(rows[0].length - 1, Math.max(0, c)),
  ];
}
export function extent(rows) {
  let r = 0,
    c = 0;
  rows.forEach((row, y) =>
    row.forEach((cell, x) => {
      if (cell.text) {
        r = Math.max(r, y);
        c = Math.max(c, x);
      }
    }),
  );
  return [r, c];
}
export function expand(rows) {
  const [r, c] = extent(rows);
  while (rows.length < r + 5) rows.push(rows[0].map(blankCell));
  for (const row of rows)
    while (row.length < c + 3)
      row.push({ ...blankCell(), bold: row === rows[0] });
}
export function jump(rows, [y, x], dy, dx) {
  const next = () => rows[y + dy]?.[x + dx];
  const filled = !!(rows[y][x].text && next()?.text);
  while (next()) {
    if (filled && !next().text) break;
    y += dy;
    x += dx;
    if (!filled && rows[y][x].text) break;
  }
  return [y, x];
}

export function reshape(rows, axis, index, insert) {
  if (axis === 0) {
    if (insert) rows.splice(index, 0, rows[0].map(blankCell));
    else rows.splice(index, 1);
  } else {
    for (const row of rows) {
      if (insert)
        row.splice(index, 0, { ...blankCell(), bold: row === rows[0] });
      else row.splice(index, 1);
    }
  }
  // Shift references with the underlying cells. Ranges shrink at a deleted boundary.
  for (const row of rows)
    for (const cell of row) {
      if (!cell.text.startsWith("=")) continue;
      cell.text = cell.text.replace(/[A-Z]+\d+(?::[A-Z]+\d+)?/gi, (token) => {
        const cells = parseAddress(token);
        if (!insert && cells.every((p) => p[axis] === index)) return "#REF!";
        for (const p of cells) {
          if (insert && p[axis] >= index) p[axis]++;
          else if (!insert && p[axis] > index) p[axis]--;
          else if (
            !insert &&
            p[axis] === index &&
            cells.some((t) => t[axis] < index)
          )
            p[axis]--;
        }
        return cells.map((p) => cellName(...p)).join(":");
      });
    }
}

// Evaluate numeric expressions without executing any input as JavaScript.
// Memoize each cell per render, including the cycle sentinel.
export function calculator(rows) {
  const memo = new Map();
  const errors = new Map();
  function number(r, c) {
    const cell = rows[r]?.[c];
    if (!cell) return 0;
    if (memo.has(cell)) return memo.get(cell);
    if (!cell.text.startsWith("="))
      return Number(cell.text.replaceAll(",", ""));
    memo.set(cell, NaN);
    errors.set(cell, "#REF!");
    const expression = cell.text.slice(1).toUpperCase().replace(/\s/g, "");
    if (expression.includes("#REF!")) return NaN;
    let error = "#NAME?";
    function readCell(y, x) {
      const v = number(y, x);
      if (!Number.isFinite(v)) error = errors.get(rows[y]?.[x]) || "#REF!";
      return v;
    }
    const tokens =
      expression.match(
        /(?:SUM|AVERAGE|MIN|MAX|COUNT)\([A-Z]+\d+:[A-Z]+\d+\)|[A-Z]+\d+|\d*\.?\d+|[()+*/-]/g,
      ) || [];
    if (
      !tokens.length ||
      tokens.length > 256 ||
      tokens.join("") !== expression
    ) {
      errors.set(cell, error);
      return NaN;
    }
    let i = 0;
    function atom() {
      const s = tokens[i++];
      if (!s) return NaN;
      if (s === "-" || s === "+") return (s === "-" ? -1 : 1) * atom();
      if (s === "(") {
        const result = add();
        return tokens[i++] === ")" ? result : NaN;
      }
      if (s.includes("(")) {
        const op = s.slice(0, s.indexOf("("));
        const [[a, b], [y, x]] = parseAddress(s.slice(op.length + 1, -1));
        if (!rows[a]?.[b] || !rows[y]?.[x]) return NaN;
        let total = 0,
          count = 0,
          min = Infinity,
          max = -Infinity;
        for (let j = a; j <= y; j++)
          for (let k = b; k <= x; k++) {
            if (!rows[j][k].text) continue;
            const v = readCell(j, k);
            if (!Number.isFinite(v)) {
              if (rows[j][k].text.startsWith("=")) return NaN;
              continue;
            }
            count++;
            total += v;
            min = Math.min(min, v);
            max = Math.max(max, v);
          }
        if (op === "COUNT") return count;
        if (op === "AVERAGE") return total / count;
        if (op === "MIN") return count ? min : 0;
        if (op === "MAX") return count ? max : 0;
        return total;
      }
      if (/^[A-Z]/.test(s)) return readCell(...parseAddress(s)[0]);
      return Number(s);
    }
    function multiply() {
      let v = atom();
      while (tokens[i] === "*" || tokens[i] === "/") {
        const op = tokens[i++],
          rhs = atom();
        if (op === "/" && rhs === 0) error = "#DIV/0!";
        v = op === "*" ? v * rhs : v / rhs;
      }
      return v;
    }
    function add() {
      let v = multiply();
      while (tokens[i] === "+" || tokens[i] === "-")
        v = tokens[i++] === "+" ? v + multiply() : v - multiply();
      return v;
    }
    const result = add();
    const val = i === tokens.length && Number.isFinite(result) ? result : NaN;
    if (!Number.isFinite(val)) errors.set(cell, error);
    memo.set(cell, val);
    return val;
  }
  function display(r, c) {
    const { text, fmt } = rows[r][c];
    if (!text) return "";
    const num = number(r, c);
    if (!Number.isFinite(num))
      return text.startsWith("=") ? errors.get(rows[r][c]) : text;
    if (fmt === "Currency")
      return num.toLocaleString("en-US", {
        style: "currency",
        currency: "USD",
      });
    if (fmt === "Percent")
      return num.toLocaleString("en-US", { style: "percent" });
    if (fmt === "Number")
      return num.toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      });
    return text.startsWith("=") ? num.toLocaleString("en-US") : text;
  }
  return { number, display };
}

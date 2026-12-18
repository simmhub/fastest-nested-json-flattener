// Fastest Nested JSON Flattener to Dotted CSV — make.fun entry
// Node.js, standard library only. Least CPU time wins, so: one flattening
// pass, plain-object row maps, no regex on the hot path.
//
// Input modes:
//   node main.mjs < sample.txt          (stdin -> stdout, public sample)
//   node main.mjs in.json out.csv       (explicit files)
//   /input/<id>.in -> /output/<id>.out  (grader file mode, auto-detected)

import { readFileSync, writeFileSync, readdirSync, mkdirSync } from "node:fs";

function flattenToCsv(text) {
  const rows = JSON.parse(text);
  if (!Array.isArray(rows) || rows.length === 0) return "";

  const columns = new Set();
  const flatRows = new Array(rows.length);

  for (let i = 0; i < rows.length; i++) {
    const flat = Object.create(null);
    // Iterative stack of [value, prefix]; avoids recursion overhead.
    const stack = [[rows[i], ""]];
    while (stack.length !== 0) {
      const [value, prefix] = stack.pop();
      if (value !== null && typeof value === "object" && !Array.isArray(value)) {
        const keys = Object.keys(value);
        for (let k = keys.length - 1; k >= 0; k--) {
          const key = keys[k];
          stack.push([value[key], prefix === "" ? key : prefix + "." + key]);
        }
      } else if (prefix !== "") {
        columns.add(prefix);
        flat[prefix] =
          value === null
            ? ""
            : Array.isArray(value)
              ? JSON.stringify(value)
              : typeof value === "string"
                ? value
                : String(value);
      }
    }
    flatRows[i] = flat;
  }

  const cols = [...columns].sort();
  const width = cols.length;
  const lines = new Array(flatRows.length + 1);
  lines[0] = cols.map(quote).join(",");

  for (let i = 0; i < flatRows.length; i++) {
    const flat = flatRows[i];
    const cells = new Array(width);
    for (let c = 0; c < width; c++) {
      const v = flat[cols[c]];
      cells[c] = v === undefined || v === "" ? "" : quote(v);
    }
    lines[i + 1] = cells.join(",");
  }
  return lines.join("\n") + "\n";
}

function quote(s) {
  if (
    s.indexOf(",") === -1 &&
    s.indexOf('"') === -1 &&
    s.indexOf("\n") === -1 &&
    s.indexOf("\r") === -1
  ) {
    return s;
  }
  return '"' + s.replaceAll('"', '""') + '"';
}

const [, , inArg, outArg] = process.argv;
if (inArg !== undefined) {
  const csv = flattenToCsv(readFileSync(inArg, "utf8"));
  if (outArg !== undefined) writeFileSync(outArg, csv);
  else process.stdout.write(csv);
} else {
  let inputFiles = null;
  try {
    inputFiles = readdirSync("/input").filter((f) => f.endsWith(".in"));
  } catch {
    inputFiles = null;
  }
  if (inputFiles !== null && inputFiles.length !== 0) {
    mkdirSync("/output", { recursive: true });
    for (const file of inputFiles) {
      const csv = flattenToCsv(readFileSync("/input/" + file, "utf8"));
      writeFileSync("/output/" + file.slice(0, -3) + ".out", csv);
    }
  } else {
    process.stdout.write(flattenToCsv(readFileSync(0, "utf8")));
  }
}

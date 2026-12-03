// Scope the original v1 globals.css under `.v1` and exclude `.nx` (new-version) islands.
import fs from "node:fs";
import postcss from "postcss";
const [,, src, out] = process.argv;
const css = fs.readFileSync(src, "utf8");
const root = postcss.parse(css);
const mapSel = (sel) => {
  sel = sel.trim();
  if (sel === ":root" || sel === "html" || sel === "body" || sel === "html, body") return ".v1";
  if (/^\[data-theme=?"?dark"?\]$/.test(sel)) return '[data-theme="dark"] .v1';
  let prefix = ".v1";
  // keep html/theme/lang qualifiers in front of the scope
  const m = sel.match(/^((?:html)?(?:\[[^\]]+\])*)\s*(body)?\s*(.*)$/);
  let head = "", rest = sel;
  if (m && (m[1] || m[2])) { head = m[1]; rest = m[3]; }
  if (head && head !== "html") prefix = `${head.replace(/^html/, "html")} .v1`;
  else if (head === "html") prefix = "html .v1";
  if (!rest) return prefix;
  if (rest === "*") return `${prefix} *:not(.nx *)`;
  // insert :not(.nx *) before trailing pseudo-element / state chain of the last compound
  const pe = rest.match(/(::[a-zA-Z-]+(\([^)]*\))?|:(before|after|first-line|first-letter))$/);
  let core = rest, tail = "";
  if (pe && pe.index > 0) { core = rest.slice(0, pe.index); tail = pe[0]; }
  // bare element resets (a, button, input…) get zero specificity so page-level class rules still win
  if (/^[a-z][a-z0-9]*$/.test(core) && !tail && prefix === ".v1") return `:where(.v1 ${core}:not(.nx *))`;
  return `${prefix} ${core}:not(.nx *)${tail}`;
};
root.walkRules((rule) => {
  if (rule.parent && rule.parent.type === "atrule" && /keyframes/i.test(rule.parent.name)) return;
  rule.selectors = rule.selectors.map(mapSel);
});
fs.writeFileSync(out, root.toString());
console.log("rules:", root.nodes.length);

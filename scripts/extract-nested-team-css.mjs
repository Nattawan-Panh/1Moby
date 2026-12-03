// One-off: pull the nested v1 manager/team styles (".manager-*", ".team-*") out of the nested app's globals.css.
import fs from "node:fs";
import postcss from "postcss";
const [src, out] = process.argv.slice(2);
const root = postcss.parse(fs.readFileSync(src, "utf8"));
const keep = postcss.root();
const wanted = (sel) => /\.(manager-|team-|insight-|orange-pill|warning-text)/.test(sel);
root.each((node) => {
  if (node.type === "rule" && wanted(node.selector)) keep.append(node.clone());
  else if (node.type === "atrule" && node.name === "media") {
    const m = node.clone({ nodes: [] });
    node.each((r) => { if (r.type === "rule" && wanted(r.selector)) m.append(r.clone()); });
    if (m.nodes.length) keep.append(m);
  } else if (node.type === "atrule" && /keyframes/.test(node.name) && /team|manager/.test(node.params)) keep.append(node.clone());
});
fs.writeFileSync(out, "/* Extracted from the nested v1 app globals.css (manager/team pages). Scoped by scripts/scope-v1-css.mjs. */\n" + keep.toString());
console.log("rules", keep.nodes.length);

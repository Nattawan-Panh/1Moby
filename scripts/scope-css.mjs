// Build-time helper (run: npm run css) — generates the two scoped stylesheets:
//  - app/v1.css   : original v1 design (old-root globals) scoped to `.v1`, excluding `.nx` islands
//  - app/globals.css : new design system, applied everywhere except inside `.v1` (unless inside `.nx`)
import fs from "node:fs";
import postcss from "postcss";

const NOT_V1 = ":is(.nx *, .nx, :not(.v1 *))";
function scopeNew(src, out) {
  const root = postcss.parse(fs.readFileSync(src, "utf8"));
  root.walkRules((rule) => {
    if (rule.parent?.type === "atrule" && /keyframes/i.test(rule.parent.name)) return;
    rule.selectors = rule.selectors.map((s) => {
      s = s.trim();
      if (/^(:root|html|body|\*|::backdrop)$/.test(s) || s.startsWith("dialog")) return s;
      const pe = s.match(/::[a-zA-Z-]+$/);
      return pe ? `${s.slice(0, pe.index)}${NOT_V1}${pe[0]}` : `${s}${NOT_V1}`;
    });
  });
  fs.writeFileSync(out, root.toString());
}
scopeNew("styles/app.src.css", "app/globals.css");
console.log("ok");

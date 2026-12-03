// Turns `<style jsx>{`...`}</style>` blocks into `<style jsx global>` with every selector
// prefixed by the page root class, so styles also reach <Link> elements (scoped styled-jsx skips components).
// usage: node scripts/globalize-jsx-style.mjs <file.tsx> <rootClass>
import fs from "node:fs";
import postcss from "postcss";
const [file, root] = process.argv.slice(2);
let src = fs.readFileSync(file, "utf8");
src = src.replace(/<style jsx>\{`([\s\S]*?)`\}<\/style>/g, (_, css) => {
  const ast = postcss.parse(css);
  ast.walkRules((rule) => {
    if (rule.parent?.type === "atrule" && /keyframes/.test(rule.parent.name)) return;
    rule.selectors = rule.selectors.map((s) => {
      s = s.trim();
      if (s.startsWith(`.${root}`)) return s;
      if (s.startsWith(":global(")) return s.replace(/^:global\((.*)\)$/, "$1");
      return `.${root} ${s}`;
    });
  });
  return "<style jsx global>{`" + ast.toString() + "`}</style>";
});
fs.writeFileSync(file, src);
console.log("globalized", file);

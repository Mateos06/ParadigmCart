// Build a portable, offline demo from the original independent source files.
// This file does not participate in application logic.
import { readFileSync, writeFileSync } from "node:fs";
const read = path => readFileSync(new URL(path, import.meta.url), "utf8");
const stripModuleSyntax = source => source
  .replace(/^import .*;\s*$/gm, "")
  .replace(/^export /gm, "");
const names = ["imperative", "procedural", "oop", "functional"];
const script = [
  stripModuleSyntax(read("scripts/catalog.js")),
  "const engines = {};",
  ...names.map(name =>
    'engines.' + name + ' = (() => {\n' + stripModuleSyntax(read("scripts/" + name + ".js")) +
    '\nreturn { update, summarize };\n})();'),
  stripModuleSyntax(read("scripts/app.js"))
].join("\n\n");
const html = read("index.html")
  .replace('<link rel="stylesheet" href="style.css">', "<style>\n" + read("style.css") + "\n</style>")
  .replace('<script type="module" src="scripts/app.js"></script>', "")
  .replace("</body>", () => "<script>\n" + script + "\n</script>\n</body>");
writeFileSync(new URL("ParadigmCart_Demo.html", import.meta.url), html);
console.log("Generated ParadigmCart_Demo.html");

// Menulis dist/llms.txt: panduan (llms-guide.md) + daftar komponen dan prop yang dibaca dari tipe sumber,
// supaya daftarnya tidak pernah tertinggal dari kode.
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import ts from "typescript";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1")), "..");
const entry = path.join(root, "src/index.ts");
const program = ts.createProgram([entry], {
  jsx: ts.JsxEmit.ReactJSX,
  module: ts.ModuleKind.ESNext,
  moduleResolution: ts.ModuleResolutionKind.Bundler,
  target: ts.ScriptTarget.ES2020,
  strict: true,
  skipLibCheck: true,
  noEmit: true,
});
const checker = program.getTypeChecker();
const own = (d) => d.getSourceFile().fileName.includes("/packages/ui/src/");
const exported = checker.getExportsOfModule(checker.getSymbolAtLocation(program.getSourceFile(entry.replace(/\\/g, "/"))));

const sections = [];
for (const symbol of exported.sort((a, b) => a.name.localeCompare(b.name))) {
  if (!/^[A-Z][a-z]/.test(symbol.name)) continue;
  const target = symbol.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(symbol) : symbol;
  const declaration = target.valueDeclaration;
  if (!declaration) continue;
  const signature = checker.getTypeOfSymbolAtLocation(target, declaration).getCallSignatures()[0];
  const parameter = signature?.getParameters()[0];
  const props = parameter ? checker.getTypeOfSymbolAtLocation(parameter, declaration).getProperties() : [];
  if (!signature) continue;
  const lines = props
    .filter((p) => p.declarations?.some(own))
    .map((p) => {
      const node = p.declarations.find(own);
      const optional = p.flags & ts.SymbolFlags.Optional ? "?" : "";
      const written = node.type?.getText();
      const resolved = checker.getTypeOfSymbolAtLocation(p, declaration);
      // Alias lokal seperti `Size` dijabarkan menjadi nilai-nilainya.
      const literals = resolved.isUnion() ? resolved.types.filter((t) => !(t.flags & ts.TypeFlags.Undefined)) : [];
      const type =
        /^[A-Z]\w*$/.test(written ?? "") && literals.length && literals.every((t) => t.isStringLiteral())
          ? literals.map((t) => `"${t.value}"`).join(" | ")
          : (written ?? checker.typeToString(resolved));
      return `- \`${p.name}${optional}: ${type.replace(/\s+/g, " ")}\``;
    });
  sections.push(`### ${symbol.name}\n${lines.join("\n") || "- standard HTML attributes and children only"}`);
}

const guide = readFileSync(path.join(root, "scripts/llms-guide.md"), "utf8").replace(/\r\n/g, "\n");
writeFileSync(
  path.join(root, "dist/llms.txt"),
  `${guide}\n## Components\n\nStandard HTML attributes of the underlying element are accepted as well and are not repeated here.\n\n${sections.join("\n\n")}\n`,
);
console.log(`llms.txt: ${sections.length} components`);

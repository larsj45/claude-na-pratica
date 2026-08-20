import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const root = new URL("../", import.meta.url);
const [html, css, script, readme, briefing, prompts] = await Promise.all([
  readFile(new URL("index.html", root), "utf8"),
  readFile(new URL("style.css", root), "utf8"),
  readFile(new URL("script.js", root), "utf8"),
  readFile(new URL("README.md", root), "utf8"),
  readFile(new URL("BRIEFING.md", root), "utf8"),
  readFile(new URL("PROMPTS.md", root), "utf8"),
]);

assert.match(html, /<title>Uma ideia vira software \| Claude na Prática<\/title>/);
assert.match(html, /Montar o primeiro sprint/);
assert.match(html, /script\.js/);
assert.match(css, /@media \(max-width: 800px\)/);
assert.match(script, /organizador de cardápio semanal/);
assert.match(readme, /não exige instalação/);
assert.match(briefing, /Não usar login, pagamentos, banco de dados ou APIs externas/);
assert.match(prompts, /Antes de programar/);

console.log("SMOKE_OK");

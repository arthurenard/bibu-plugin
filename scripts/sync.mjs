// Copies Bibu's skills into this repository and writes their list into README.md.
// Usage: node scripts/sync.mjs <path to the Bibu folder>
// The skills come from apps/web/public/skills (the files meetbibu.com/skills serves); their titles, sentences and
// groups from the website's catalog and its English dictionary. Run it when a skill changes, then raise "version"
// in the five manifests and push.
import fs from "node:fs";
import path from "node:path";

const bibu = process.argv[2];
if (!bibu) throw new Error("Usage: node scripts/sync.mjs <path to the Bibu folder>");
const root = path.resolve(import.meta.dirname, "..");
const read = (p) => fs.readFileSync(path.join(bibu, p), "utf8");

const catalog = read("apps/web/src/app/skills/catalog.ts");
const categories = [...catalog.matchAll(/\{ id: "([a-z]+)", icon:/g)].map((m) => m[1]);
const skills = [...catalog.matchAll(/\{ slug: "([a-z0-9-]+)", category: "([a-z]+)" \}/g)].map((m) => ({ slug: m[1], category: m[2] }));
const dict = read("apps/web/src/i18n/parts/skills.ts");
const en = dict.slice(dict.indexOf("\n  en: {"));
const words = Object.fromEntries([...en.matchAll(/"(skills\.[^"]+)":\s*"((?:[^"\\]|\\.)*)"/g)].map((m) => [m[1], JSON.parse(`"${m[2]}"`)]));
// YAML misreads a plain value holding ": " or " #": such a value goes in double quotes (JSON's escapes are YAML's).
const quoteFrontmatter = (text) =>
  text.replace(/^---\n([\s\S]*?)\n---\n/, (all, head) => {
    const lines = head.split("\n").map((line) => {
      const m = /^([A-Za-z_-]+): +(.*)$/.exec(line);
      if (!m || /^["']/.test(m[2]) || !/: | #/.test(m[2])) return line;
      return `${m[1]}: ${JSON.stringify(m[2])}`;
    });
    return `---\n${lines.join("\n")}\n---\n`;
  });
const word = (k) => {
  if (!(k in words)) throw new Error(`Missing in the dictionary: ${k}`);
  return words[k];
};

// The skills folder: exactly Bibu's skills, each folder as it is.
const out = path.join(root, "skills");
fs.rmSync(out, { recursive: true, force: true });
for (const { slug } of skills) {
  const name = `bibu-${slug}`;
  fs.cpSync(path.join(bibu, "apps/web/public/skills", name), path.join(out, name), { recursive: true });
  const file = path.join(out, name, "SKILL.md");
  fs.writeFileSync(file, quoteFrontmatter(fs.readFileSync(file, "utf8")));
  const head = fs.readFileSync(file, "utf8").split("---")[1] ?? "";
  if (!head.includes(`\nname: ${name}\n`)) throw new Error(`${name}: its SKILL.md name differs from its folder`);
}

// The README's list, by group, in the website's order.
const list = categories
  .map((c) => {
    const items = skills.filter((s) => s.category === c);
    if (!items.length) return "";
    const lines = items.map((s) => `- **${word(`skills.item.${s.slug}.title`)}** (\`bibu-${s.slug}\`): ${word(`skills.item.${s.slug}.text`)}`);
    return `### ${word(`skills.category.${c}`)}\n\n${lines.join("\n")}\n`;
  })
  .filter(Boolean)
  .join("\n");
const readme = path.join(root, "README.md");
const text = fs.readFileSync(readme, "utf8");
const start = "<!-- skills:start -->";
const end = "<!-- skills:end -->";
if (!text.includes(start) || !text.includes(end)) throw new Error("README.md has lost its skills markers");
fs.writeFileSync(readme, `${text.slice(0, text.indexOf(start) + start.length)}\n\n${list}\n${text.slice(text.indexOf(end))}`);

// The count in the descriptions.
for (const f of ["README.md", "plugin.json", ".claude-plugin/plugin.json", ".claude-plugin/marketplace.json", "gemini-extension.json"]) {
  const p = path.join(root, f);
  fs.writeFileSync(p, fs.readFileSync(p, "utf8").replace(/\b\d+ outbound skills\b/g, `${skills.length} outbound skills`));
}
console.log(`${skills.length} skills copied, README.md written.`);

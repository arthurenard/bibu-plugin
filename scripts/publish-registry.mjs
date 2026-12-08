// Publishes server.json to the official MCP Registry (registry.modelcontextprotocol.io) as com.meetbibu/bibu.
// Usage: node scripts/publish-registry.mjs server.json [domain] [--dry]
// HTTP domain auth: the registry reads https://meetbibu.com/.well-known/mcp-registry-auth (the public key); this
// script signs a timestamp with the private key kept in ~/.ssh/bibu-mcp-registry.pem (never in this repository).
// Raise "version" in server.json before publishing a change.
import crypto from "node:crypto"; import fs from "node:fs"; import os from "node:os";
const [file, domain = "meetbibu.com", dry] = process.argv.slice(2);
const server = JSON.parse(fs.readFileSync(file, "utf8"));
const key = crypto.createPrivateKey(fs.readFileSync(`${os.homedir()}/.ssh/bibu-mcp-registry.pem`));
const base = "https://registry.modelcontextprotocol.io";
const proof = await fetch(`https://${domain}/.well-known/mcp-registry-auth`, { redirect: "manual" });
const record = (await proof.text()).trim();
const pub = crypto.createPublicKey(key).export({ type: "spki", format: "der" }).subarray(-32).toString("base64");
console.log("proof", proof.status, record === `v=MCPv1; k=ed25519; p=${pub}` ? "matches the key" : `DIFFERS: ${record.slice(0, 80)}`);
if (record !== `v=MCPv1; k=ed25519; p=${pub}`) process.exit(1);
const timestamp = new Date().toISOString().replace(/\.\d{3}Z$/, "Z");
const signed_timestamp = crypto.sign(null, Buffer.from(timestamp), key).toString("hex");
let token;
for (const v of ["v0.1", "v0"]) {
  const r = await fetch(`${base}/${v}/auth/http`, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify({ domain, timestamp, signed_timestamp }) });
  const body = await r.text();
  console.log("auth", v, r.status, r.ok ? "(token received)" : body.slice(0, 300));
  if (r.ok) { const j = JSON.parse(body); token = j.registry_token ?? j.registryToken ?? j.token; console.log("token fields", Object.keys(j)); break; }
}
if (!token) process.exit(1);
if (dry === "--dry") { console.log("dry run: not published"); process.exit(0); }
for (const v of ["v0.1", "v0"]) {
  const r = await fetch(`${base}/${v}/publish`, { method: "POST", headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" }, body: JSON.stringify(server) });
  const body = await r.text();
  console.log("publish", v, r.status, body.slice(0, 600));
  if (r.status !== 404) break;
}

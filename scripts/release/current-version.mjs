import { appendFileSync, readFileSync } from "node:fs";

const packageJson = JSON.parse(
  readFileSync(new URL("../../package.json", import.meta.url), "utf8"),
);
const version = packageJson.version;

if (typeof version !== "string" || version.trim() === "") {
  throw new Error("package.json must contain a non-empty string version.");
}

const tag = `v${version}`;

console.log(`version=${version}`);
console.log(`tag=${tag}`);

if (process.env.GITHUB_OUTPUT) {
  appendFileSync(process.env.GITHUB_OUTPUT, `version=${version}\n`);
  appendFileSync(process.env.GITHUB_OUTPUT, `tag=${tag}\n`);
}

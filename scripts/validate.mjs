import { access, readFile, readdir } from 'node:fs/promises';

const apps = ['optimusflow','invoicepilot','clinicdesk-ai','fieldops-mobile','voiceagent-qa','webhooklab'];
const failures = [];
for (const app of apps) {
  for (const file of ['index.html','app.js','README.md']) {
    try { await access(new URL(`../apps/${app}/${file}`, import.meta.url)); } catch { failures.push(`${app}/${file} is missing`); }
  }
  const html = await readFile(new URL(`../apps/${app}/index.html`, import.meta.url), 'utf8');
  if (!html.includes('viewport')) failures.push(`${app}/index.html lacks a viewport declaration`);
  if (!html.includes('../../packages/workspace/styles.css')) failures.push(`${app}/index.html does not load the shared design system`);
}
if (failures.length) { console.error(failures.join('\n')); process.exit(1); }
const catalogEntries = (await readdir(new URL('../apps/', import.meta.url), { withFileTypes: true })).filter((entry) => entry.isDirectory());
if (catalogEntries.length !== 30) {
  console.error(`Expected 30 app directories; found ${catalogEntries.length}.`);
  process.exit(1);
}
for (const entry of catalogEntries) {
  try { await access(new URL(`../apps/${entry.name}/README.md`, import.meta.url)); }
  catch { console.error(`${entry.name}/README.md is missing`); process.exit(1); }
}
console.log(`Validated ${apps.length} functional MVPs and ${catalogEntries.length} catalog entries.`);

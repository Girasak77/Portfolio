// Regenerate the social share images in public/og/ from the dev-only /og/[card] templates.
//
// Usage (one-time setup: `npm i -D playwright-core`; uses your installed Google Chrome):
//   1. npm run dev
//   2. node scripts/generate-og.mjs [devServerUrl]   (default http://localhost:4321/Portfolio/)
//
// Run it again after changing your name, role, or a project's summary/stack.
import { chromium } from "playwright-core";
import { mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const base = (process.argv[2] ?? "http://localhost:4321/Portfolio/").replace(/\/?$/, "/");
const outDir = fileURLToPath(new URL("../public/og/", import.meta.url));
const chromePaths = {
  win32: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  darwin: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  linux: "/usr/bin/google-chrome",
};

// Card ids must match getStaticPaths in src/pages/og/[card].astro.
const { projects } = await import("../src/data/projects.ts").catch(() => ({ projects: null }));
const slugs = projects?.map((p) => p.slug) ?? ["nubtang", "roinovel", "plotd", "bpms", "service-it", "veloce-ai", "portfolio"];
const cards = ["en", "th"].flatMap((lang) => [`default-${lang}`, ...slugs.map((s) => `${s}-${lang}`)]);

await mkdir(outDir, { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH ?? chromePaths[process.platform] });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const card of cards) {
  const res = await page.goto(`${base}og/${card}/`, { waitUntil: "networkidle" });
  if (!res?.ok()) throw new Error(`${card}: HTTP ${res?.status()} — is the dev server running at ${base}?`);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: `${outDir}${card}.png`, type: "png" });
  console.log("✓", card);
}
await browser.close();

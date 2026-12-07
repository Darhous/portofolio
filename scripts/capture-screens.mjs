// Capture phone screenshots of live projects into scripts/screens/{slug}.png.
// generate-covers.py then renders them inside a phone frame on the cover.
//   npm i --no-save playwright-core && node scripts/capture-screens.mjs
import { mkdirSync, readFileSync } from "node:fs";
import { chromium } from "playwright-core";

const source = readFileSync("src/data/projects.ts", "utf8");
const targets = source
  .split(/\n  \{\n    id: /)
  .slice(1)
  .map((chunk) => ({
    slug: chunk.match(/\n    slug: "([^"]+)"/)?.[1],
    live: chunk.match(/\n    live: "([^"]+)"/)?.[1],
  }))
  .filter((item) => item.slug && item.live && (process.argv.length < 3 || process.argv.includes(item.slug)));

mkdirSync("scripts/screens", { recursive: true });
const browser = await chromium.launch({ channel: "chrome" });
const context = await browser.newContext({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
  isMobile: true,
  hasTouch: true,
  colorScheme: "dark",
});

for (const { slug, live } of targets) {
  const page = await context.newPage();
  try {
    const response = await page.goto(live, { waitUntil: "domcontentloaded", timeout: 60000 });
    await page.waitForTimeout(14000);
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    await page.waitForTimeout(800);
    await page.screenshot({ path: `scripts/screens/${slug}.png` });
    console.log(`${response?.status()} ${slug} <- ${live} | ${await page.title()}`);
  } catch (error) {
    console.log(`FAIL ${slug} <- ${live}: ${error.message.split("\n")[0]}`);
  }
  await page.close();
}
await browser.close();

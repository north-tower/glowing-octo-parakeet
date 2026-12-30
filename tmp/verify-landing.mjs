import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

const out = "tmp/landing-verify";
mkdirSync(out, { recursive: true });

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
page.setDefaultTimeout(20000);

await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });
await page.screenshot({ path: `${out}/desktop-hero.png` });

await page.locator("#categories").scrollIntoViewIfNeeded();
await page.screenshot({ path: `${out}/desktop-cats.png` });

await page.locator("#explore").scrollIntoViewIfNeeded();
await page.screenshot({ path: `${out}/desktop-explore.png` });

await page.getByRole("tab", { name: "Property" }).click();
await page.waitForTimeout(300);
const propertyCount = await page.locator(".hh-card").count();
await page.screenshot({ path: `${out}/desktop-filter-property.png` });

await page.getByRole("tab", { name: "All finds" }).click();
await page.locator(".hh-save").first().click();
const savedPressed = await page.locator(".hh-save").first().getAttribute("aria-pressed");

await page.locator(".hh-cta").scrollIntoViewIfNeeded();
await page.screenshot({ path: `${out}/desktop-cta.png` });

await page.locator(".hh-footer").scrollIntoViewIfNeeded();
await page.screenshot({ path: `${out}/desktop-footer.png` });

await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });
await page.locator("#hero-search input[name='q']").fill("milimani");
await page.locator("#hero-search").evaluate((form) => form.requestSubmit());
await page.waitForURL(/\/app/);
const searchUrl = page.url();

await page.goto("http://localhost:3000/pos", { waitUntil: "networkidle" });
const posTitle = await page.locator("h1").first().textContent();
await page.screenshot({ path: `${out}/pos.png` });

const mobile = await browser.newPage({
  viewport: { width: 390, height: 844 },
  isMobile: true,
});
await mobile.goto("http://localhost:3000/", { waitUntil: "networkidle" });
await mobile.screenshot({ path: `${out}/mobile-hero.png` });
await mobile.getByRole("button", { name: "Open menu" }).click();
await mobile.screenshot({ path: `${out}/mobile-menu.png` });
await mobile.locator("#explore").scrollIntoViewIfNeeded();
await mobile.screenshot({ path: `${out}/mobile-explore.png` });

await browser.close();

console.log(
  JSON.stringify(
    { propertyCount, savedPressed, searchUrl, posTitle },
    null,
    2,
  ),
);

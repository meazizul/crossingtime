// 24 Dec 2026: Help has a link to the how-to video on YouTube, asked for by
// Prof. Jonggi Hong and Dona Sauerburger for the O&M webinar.
import { test, expect } from "@playwright/test";
import { openApp, watchErrors } from "./helpers.mjs";

test("Help links to the how-to video, opening outside the app", async ({ page }) => {
  const errors = watchErrors(page);
  await openApp(page);
  await page.evaluate(() => gsShowScreen("help"));
  const link = page.locator("#howToVideoLink");
  await expect(link).toBeVisible();
  await expect(link).toHaveText("Watch the how-to video");
  expect(await link.getAttribute("href")).toBe("https://youtu.be/MHCD8YlkRAU");
  expect(await link.getAttribute("target")).toBe("_blank");
  expect(await link.getAttribute("rel")).toContain("noopener");
  // It comes before the sound tutorial, so a new user finds it early.
  const order = await page.evaluate(() => {
    const labels = [...document.querySelectorAll("#screen-help .card-label")].map((e) => e.textContent.trim());
    return [labels.indexOf("How-to video"), labels.indexOf("Sounds")];
  });
  expect(order[0]).toBeGreaterThanOrEqual(0);
  expect(order[0]).toBeLessThan(order[1]);
  expect(errors).toEqual([]);
});

// Build 33: Help, About says who makes the app and shows the logos of
// Stevens Institute of Technology and the Interactive Computing Lab
// (asked for by Prof. Jonggi Hong, 6 December 2026).
import { test, expect } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { openApp, watchErrors } from "./helpers.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));

test("About names who makes the app", async ({ page }) => {
  const errors = watchErrors(page);
  await openApp(page);
  await page.evaluate(() => gsShowScreen("help"));
  const credits = page.locator("#aboutCredits");
  await expect(credits).toBeVisible();
  await expect(credits).toContainText("built by Azizul Haque at the Interactive Computing Lab, Stevens Institute of Technology");
  await expect(credits).toContainText("Cindi Lashinsky");
  await expect(credits).toContainText("Dona Sauerburger");
  await expect(credits).toContainText("Prof. Jonggi Hong supervises");
  expect(errors).toEqual([]);
});

test("About shows both logos, each loaded and each with a text description", async ({ page }) => {
  await openApp(page);
  await page.evaluate(() => gsShowScreen("help"));
  const logos = page.locator("#aboutLogos img");
  await expect(logos).toHaveCount(2);
  await expect(logos.nth(0)).toHaveAttribute("alt", "Stevens Institute of Technology");
  await expect(logos.nth(1)).toHaveAttribute("alt", "Interactive Computing Lab at Stevens");
  await logos.nth(1).scrollIntoViewIfNeeded();
  for (let i = 0; i < 2; i++) {
    await expect.poll(() => logos.nth(i).evaluate((img) => img.complete && img.naturalWidth > 0)).toBe(true);
    await expect(logos.nth(i)).toBeVisible();
  }
});

test("the logos sit on a white plate in every theme, with high contrast and at the largest text size", async ({ page }) => {
  await openApp(page);
  await page.evaluate(() => gsShowScreen("help"));
  const looks = [];
  for (const theme of ["light", "dark", "inverted"]) for (const contrast of [false, true]) looks.push({ theme, contrast });
  for (const look of looks) {
    const box = await page.evaluate(({ theme, contrast }) => {
      document.body.setAttribute("data-theme", theme);
      document.body.classList.toggle("high-contrast", contrast);
      const el = document.getElementById("aboutLogos");
      const card = el.closest(".card").getBoundingClientRect();
      const r = el.getBoundingClientRect();
      const imgs = [...el.querySelectorAll("img")].map((i) => i.getBoundingClientRect());
      return { bg: getComputedStyle(el).backgroundColor, inside: r.left >= card.left && r.right <= card.right + 0.5, imgsInside: imgs.every((b) => b.left >= r.left && b.right <= r.right + 0.5 && b.height > 20) };
    }, look);
    expect(box, JSON.stringify(look)).toEqual({ bg: "rgb(255, 255, 255)", inside: true, imgsInside: true });
  }
  // The largest text size: the logos grow with the text and still fit.
  const big = await page.evaluate(() => {
    document.body.setAttribute("data-theme", "light");
    document.body.classList.remove("high-contrast");
    document.documentElement.style.fontSize = "300%";
    const el = document.getElementById("aboutLogos");
    const r = el.getBoundingClientRect();
    return { fits: [...el.querySelectorAll("img")].every((i) => { const b = i.getBoundingClientRect(); return b.left >= r.left && b.right <= r.right + 0.5; }), noSideScroll: document.documentElement.scrollWidth <= window.innerWidth + 1 };
  });
  expect(big).toEqual({ fits: true, noSideScroll: true });
});

test("the logos are in the offline cache list", async () => {
  const sw = fs.readFileSync(path.resolve(here, "../www/sw.js"), "utf8");
  expect(sw).toContain('"./img/logo-stevens.svg"');
  expect(sw).toContain('"./img/logo-iclab.png"');
  for (const f of ["logo-stevens.svg", "logo-iclab.png"]) expect(fs.existsSync(path.resolve(here, "../www/img", f))).toBe(true);
});

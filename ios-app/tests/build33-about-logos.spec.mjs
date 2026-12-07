// Build 33: Help, About says who makes the app and shows the logos of
// Stevens Institute of Technology and the Interactive Computing Lab
// (asked for by Prof. Jonggi Hong, 6 December 2026).
// Build 34: each logo on its own plate, and the names and logos are links.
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
  // Build 35: Prof. Hong right after the lab; Cindi's name as on her certification.
  await expect(credits).toContainText("Stevens Institute of Technology, with Prof. Jonggi Hong.");
  await expect(credits).toContainText("first prototype by Cynthia \u201cCindi\u201d Lashinsky, Orientation and Mobility Specialist");
  await expect(credits).toContainText("Dona Sauerburger");
  await expect(credits).not.toContainText("supervises");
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

test("each logo sits on its own white plate, apart from the other, in every theme, with high contrast and at the largest text size", async ({ page }) => {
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
      const plates = [...el.querySelectorAll(".about-logo")];
      const pr = plates.map((p) => p.getBoundingClientRect());
      // Two plates that do not touch: side by side or one under the other, with a gap.
      const apart = pr.length === 2 && (pr[1].left - pr[0].right >= 8 || pr[1].top - pr[0].bottom >= 8);
      return { bg: plates.map((p) => getComputedStyle(p).backgroundColor).join("|"), inside: r.left >= card.left && r.right <= card.right + 0.5, imgsInside: imgs.every((b, i) => b.left >= pr[i].left && b.right <= pr[i].right + 0.5 && b.height > 20), apart };
    }, look);
    expect(box, JSON.stringify(look)).toEqual({ bg: "rgb(255, 255, 255)|rgb(255, 255, 255)", inside: true, imgsInside: true, apart: true });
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

test("build 34: the three names and the two logos are links that open outside the app", async ({ page }) => {
  await openApp(page);
  await page.evaluate(() => gsShowScreen("help"));
  const want = {
    "Azizul Haque": "https://azizulhaque.me/",
    "Interactive Computing Lab": "https://interactivecomputinglab.github.io/",
    "Stevens Institute of Technology": "https://www.stevens.edu/",
  };
  for (const [name, href] of Object.entries(want)) {
    const link = page.locator("#aboutCredits a", { hasText: name });
    await expect(link).toHaveCount(1);
    await expect(link).toHaveAttribute("href", href);
    await expect(link).toHaveAttribute("target", "_blank");
    await expect(link).toHaveAttribute("rel", /noopener/);
    expect(await link.evaluate((a) => getComputedStyle(a).textDecorationLine)).toContain("underline");
  }
  await expect(page.getByRole("link", { name: "Stevens Institute of Technology" })).toHaveCount(2);   // the name and the logo
  await expect(page.locator("#aboutLogos a").nth(0)).toHaveAttribute("href", "https://www.stevens.edu/");
  await expect(page.locator("#aboutLogos a").nth(1)).toHaveAttribute("href", "https://interactivecomputinglab.github.io/");
  await expect(page.getByRole("link", { name: "Interactive Computing Lab at Stevens" })).toHaveCount(1);
  await expect(page.locator("#aboutLinksNote")).toContainText("open in your browser");
  // Cindi and Dona are named, and Prof. Hong, as before.
  await expect(page.locator("#aboutCredits")).toContainText("Cynthia \u201cCindi\u201d Lashinsky");
});

test("the logos are in the offline cache list", async () => {
  const sw = fs.readFileSync(path.resolve(here, "../www/sw.js"), "utf8");
  expect(sw).toContain('"./img/logo-stevens.svg"');
  expect(sw).toContain('"./img/logo-iclab.png"');
  for (const f of ["logo-stevens.svg", "logo-iclab.png"]) expect(fs.existsSync(path.resolve(here, "../www/img", f))).toBe(true);
});

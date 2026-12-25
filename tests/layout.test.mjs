import { chromium } from "playwright";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const baseURL = process.env.BASE_URL || "http://127.0.0.1:3000";
const axe = createRequire(import.meta.url).resolve("axe-core/axe.min.js");
const widths = [
  320, 351, 352, 353, 360, 375, 379, 380, 381, 390, 414, 511, 512, 513, 540,
  640, 699, 700, 701, 767, 768, 769, 834, 895, 896, 897, 900, 959, 960, 961,
  1023, 1024, 1025, 1280, 1440, 1920,
];
const pages = [
  "/",
  "/projects",
  "/blog",
  "/blog/hello-world",
  "/blog/rebuilding-my-portfolio",
  "/missing-page",
];
const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL });
const failures = [];
let measurements = 0,
  audits = 0;

async function checkLayout(page, width, height) {
  await page.setViewportSize({ width, height });
  const layout = await page.evaluate(async () => {
    await document.fonts.ready;
    await new Promise((resolve) =>
      requestAnimationFrame(() => requestAnimationFrame(resolve)),
    );
    const bounds = [
      ...document.querySelectorAll(
        "a,button,summary,nav,h1,h2,h3,h4,p,img,input,textarea",
      ),
    ]
      .filter((el) => {
        const r = el.getBoundingClientRect();
        return r.width > 0 && (r.x < -1 || r.right > innerWidth + 1);
      })
      .map((el) => el.outerHTML.slice(0, 85));
    return {
      width: document.documentElement.scrollWidth,
      topGithubLinks: [
        ...document.querySelectorAll(
          '.masthead a[aria-label="GitHub"], .intro a[aria-label="GitHub"]',
        ),
      ].filter((link) => link.getClientRects().length > 0).length,
      bounds,
      fonts: [...document.fonts]
        .filter((font) => font.status === "loaded")
        .map((font) => font.family.toLowerCase()),
      broken: [...document.images]
        .filter((i) => i.complete && !i.naturalWidth)
        .map((i) => i.currentSrc),
    };
  });
  measurements++;
  if (
    layout.width !== width ||
    (new URL(page.url()).pathname === "/" && layout.topGithubLinks !== 1) ||
    layout.bounds.length ||
    layout.broken.length ||
    !layout.fonts.includes("geistsans")
  )
    failures.push([page.url(), width, height, layout]);
}
async function audit(page, theme, width) {
  await page.addScriptTag({ path: axe });
  const violations = await page.evaluate(async () => {
    const results = await window.axe.run({
      runOnly: {
        type: "tag",
        values: [
          "wcag2a",
          "wcag2aa",
          "wcag21a",
          "wcag21aa",
          "wcag22aa",
          "best-practice",
        ],
      },
    });
    return results.violations.map((v) => [
      v.id,
      v.nodes.map((n) => n.target),
      v.nodes[0].failureSummary,
    ]);
  });
  audits++;
  if (violations.length) failures.push([page.url(), theme, width, violations]);
}
try {
  for (const theme of ["light", "dark"]) {
    const page = await browser.newPage({ baseURL, reducedMotion: "reduce" });
    page.on("pageerror", (error) => failures.push(error.message));
    page.on("console", (msg) => {
      if (msg.type() === "error" && !msg.text().includes("404"))
        failures.push(msg.text());
    });
    await page.route("**/*", (route) =>
      new URL(route.request().url()).origin === new URL(baseURL).origin
        ? route.continue()
        : route.fulfill({ body: "", contentType: "text/javascript" }),
    );
    await page.addInitScript(
      (theme) => localStorage.setItem("portfolio-theme", theme),
      theme,
    );
    for (const path of pages) {
      const result = await page.goto(path);
      assert.equal(result.status(), path === "/missing-page" ? 404 : 200);
      for (const width of widths) {
        await checkLayout(page, width, width >= 1024 ? 900 : 844);
        if ([390, 1440].includes(width)) await audit(page, theme, width);
      }
      for (const [width, height] of [
        [844, 390],
        [667, 375],
        [1280, 600],
      ])
        await checkLayout(page, width, height);
      if (path === "/") {
        await page.evaluate(() => {
          for (const el of document.querySelectorAll("details")) el.open = true;
        });
        for (const w of [320, 768, 1440]) await checkLayout(page, w, 800);
        await page.setViewportSize({ width: 390, height: 844 });
        await page.getByRole("button", { name: "Open menu" }).click();
        await audit(page, theme, "menu");
        await page.keyboard.press("Escape");
      }
      await page.addStyleTag({ content: "html {font-size:200%}" });
      for (const w of [320, 390, 768, 1440]) await checkLayout(page, w, 800);
    }
    await page.close();
  }
} finally {
  console.log(
    measurements +
      " layouts checked, " +
      audits +
      " axe scans, " +
      failures.length +
      " failures",
  );
  await browser.close();
}
assert.equal(failures.length, 0, JSON.stringify(failures, null, 2));

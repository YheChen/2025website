import assert from "node:assert/strict";
import { chromium } from "playwright";

const baseURL = process.env.BASE_URL || "http://127.0.0.1:3000";
const { origin, hostname } = new URL(baseURL);
assert.ok(
  ["127.0.0.1", "localhost", "[::1]"].includes(hostname),
  "Use a local preview",
);
const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL });

try {
  const context = await browser.newContext({
    baseURL,
    viewport: { width: 390, height: 844 },
    serviceWorkers: "block",
    reducedMotion: "reduce",
  });
  const page = await context.newPage();
  page.setDefaultTimeout(8000);

  // Only local reads reach the network. Hold the first mock response until
  // the form's pending state has been verified, then allow one retry.
  const submissions = [];
  let releaseError;
  const pending = new Promise((resolve) => {
    releaseError = resolve;
  });
  await context.route("**/*", async (route) => {
    const request = route.request();
    const url = new URL(request.url());
    if (url.origin === origin && request.method() === "GET")
      return route.continue();
    if (
      url.href !== "https://formspree.io/f/xgvaqqzk" ||
      request.method() !== "POST"
    ) {
      return route.abort();
    }
    submissions.push(request.postData());
    const headers = { "Access-Control-Allow-Origin": origin };
    if (submissions.length === 1) {
      await pending;
      return route.fulfill({
        headers,
        status: 422,
        json: { errors: [{ message: "Please try again." }] },
      });
    }
    return route.fulfill({ headers, json: { ok: true, next: "/" } });
  });

  await page.goto("/");
  await page.locator("html.dark").waitFor();
  await page.evaluate(() => document.fonts.ready);
  const job = await page
    .locator("#experience .job-title")
    .first()
    .boundingBox();
  assert.ok(job && job.y + job.height < 844, "First job visible on mobile");
  await page.getByRole("link", { name: "View projects" }).click();
  await page.waitForURL("**/#projects");
  await page.goto("/");
  await page.evaluate(() => localStorage.setItem("portfolio-theme", "dark"));
  await page.reload();
  await page.locator("html.dark").waitFor();
  await page.getByRole("button", { name: /light (theme|mode)/i }).click();
  await page.locator("html.light").waitFor();
  assert.equal(
    await page.evaluate(() => localStorage.getItem("portfolio-theme")),
    "light",
  );
  await page.reload();
  await page.locator("html.light").waitFor();
  await page.getByRole("button", { name: /dark (theme|mode)/i }).waitFor();

  const open = page.getByRole("button", { name: "Open menu" });
  const drawer = page.getByRole("dialog");
  const close = drawer.getByRole("button", { name: "Close menu" });
  await page.evaluate(() => scrollTo(0, 180));
  const previousY = await page.evaluate(() => scrollY);
  await open.focus();
  await page.keyboard.press("Enter");
  await close.waitFor();
  assert.ok(await drawer.evaluate((el) => el.matches(":modal")));
  assert.ok(
    await page.evaluate(() =>
      [document.documentElement, document.body].some((el) => {
        const css = getComputedStyle(el);
        return (
          ["hidden", "clip"].includes(css.overflowY) || css.position === "fixed"
        );
      }),
    ),
  );
  for (const key of ["Tab", "Shift+Tab"]) {
    await page.keyboard.press(key);
    assert.ok(
      await drawer.evaluate((el) => el.contains(document.activeElement)),
    );
  }
  await page.keyboard.press("Escape");
  await drawer.waitFor({ state: "hidden" });
  assert.ok(await open.evaluate((el) => document.activeElement === el));
  assert.equal(await page.evaluate(() => scrollY), previousY);
  await open.click();
  await close.waitFor();
  await page.mouse.click(5, 300);
  await drawer.waitFor({ state: "hidden" });
  await open.click();
  await drawer.getByRole("link", { name: "Experience" }).click();
  await drawer.waitFor({ state: "hidden" });
  await page.waitForURL("**/#experience");
  await page.waitForFunction(() => {
    const top = document
      .querySelector("#experience")
      .getBoundingClientRect().top;
    return top >= 0 && top < innerHeight;
  });

  assert.equal(await page.locator(":focus").getAttribute("id"), "experience");
  await page.keyboard.press("Tab");
  assert.ok(await page.locator("#experience summary:focus").count());
  const contact = page.locator("#contact");
  const name = contact.locator('[name="name"]');
  const email = contact.locator('[name="email"]');
  const message = contact.locator('[name="message"]');
  const submit = contact.getByRole("button", { name: /Send message/i });
  await submit.click();
  for (const field of [name, email, message]) {
    assert.ok(await field.evaluate((el) => el.validity.valueMissing));
  }
  await name.fill("Local test");
  await email.fill("invalid");
  await message.fill("Test message");
  await submit.click();
  assert.ok(await email.evaluate((el) => el.validity.typeMismatch));
  assert.equal(submissions.length, 0);
  await email.fill("local@example.com");
  await submit.click();
  await contact.locator("button:disabled").waitFor();
  releaseError();
  await contact.getByRole("alert").waitFor();
  assert.equal(await message.inputValue(), "Test message");
  await submit.click();
  await contact
    .getByText(/\bsent\b/i)
    .first()
    .waitFor();
  await contact.getByRole("heading", { name: "Message sent." }).waitFor();
  await contact.getByRole("button", { name: "Send another message" }).click();
  await page.locator("#name:focus").waitFor();
  assert.equal(submissions.length, 2);
  for (const data of submissions) assert.match(data, /Test message/);

  await page.goto("/#about");
  await page.locator("#about").waitFor({ state: "attached" });
  await page.goto("/projects");
  assert.equal(await page.locator("main article").count(), 24);
  for (const path of [
    "/blog",
    "/blog/hello-world",
    "/blog/rebuilding-my-portfolio",
  ]) {
    await page.goto(path);
    await page
      .getByText(/AI-generated placeholder/i)
      .first()
      .waitFor();
  }
  console.log(
    "Passed theme, navigation, mocked contact, project archive and blog checks.",
  );
} finally {
  await browser.close();
}

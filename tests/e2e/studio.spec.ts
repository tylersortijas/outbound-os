import { expect, test, type Page } from "@playwright/test";

const HEADLINE = "We build the software your business runs on.";
const SECTION_IDS = ["top", "services", "workforce", "process", "engagements", "notes", "faq", "contact"];
const NAV_LABELS = ["Services", "AI Workforce", "Process", "Pricing", "FAQ"];
const CALENDLY = "https://calendly.com/francisco-r-outboundos/30min";

async function gotoHome(page: Page) {
  await page.goto("/");
  // The drawing finishes drawing itself and the status line starts running.
  await expect(page.locator("#tbStatusText")).not.toHaveText("Drawing system…");
}

for (const viewport of [
  { name: "desktop 1440", width: 1440, height: 900 },
  { name: "phone 390", width: 390, height: 844 },
]) {
  test.describe(`AC-1 homepage at ${viewport.name}`, () => {
    test.use({ viewport: { width: viewport.width, height: viewport.height } });

    test("shows the headline, the sections in order, and does not scroll sideways", async ({ page }) => {
      await gotoHome(page);
      await expect(page.locator("h1")).toHaveAttribute("aria-label", HEADLINE);

      const ids = await page.locator("main > section").evaluateAll((els) => els.map((e) => e.id || e.className));
      expect(ids.filter((id) => SECTION_IDS.includes(id))).toEqual(SECTION_IDS);

      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow).toBe(0);
    });
  });
}

test("AC-1 desktop nav lists the five links and the Book a call button", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await gotoHome(page);
  const nav = page.getByRole("navigation", { name: "Primary" });
  await expect(nav.getByRole("link")).toHaveText(NAV_LABELS);
  await expect(page.getByRole("banner").getByRole("link", { name: "Book a call" })).toBeVisible();
});

test("AC-1 phone menu opens with the same links and closes on Escape", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await gotoHome(page);
  const menu = page.getByRole("button", { name: "Menu" });
  await menu.click();
  await expect(menu).toHaveAttribute("aria-expanded", "true");
  await expect(page.locator("#drawer a")).toHaveCount(NAV_LABELS.length + 1);
  await page.keyboard.press("Escape");
  await expect(menu).toHaveAttribute("aria-expanded", "false");
});

test.describe("AC-2 theme", () => {
  test("the toggle switches theme and the choice survives a reload", async ({ page }) => {
    await gotoHome(page);
    const html = page.locator("html");
    await expect(html).toHaveAttribute("data-theme", "light");
    await page.getByRole("button", { name: "Blueprint" }).click();
    await expect(html).toHaveAttribute("data-theme", "dark");
    await page.reload();
    await expect(html).toHaveAttribute("data-theme", "dark");
    await expect(page.getByRole("button", { name: "Blueprint" })).toHaveAttribute("aria-pressed", "true");
    await page.getByRole("button", { name: "Blueline" }).click();
    await expect(html).toHaveAttribute("data-theme", "light");
  });

  test("with no saved choice the page follows the system setting", async ({ browser }) => {
    const context = await browser.newContext({ colorScheme: "dark" });
    const page = await context.newPage();
    await page.goto("/");
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    await context.close();
  });
});

test.describe("AC-3 contact form (delivery itself is dev-verified)", () => {
  test("empty submit shows each field's error and sends nothing", async ({ page }) => {
    let calls = 0;
    await page.route("**/api/contact", (route) => {
      calls += 1;
      return route.abort();
    });
    await gotoHome(page);
    await page.locator("#submitBtn").click();
    await expect(page.locator("#e-name")).toHaveText("Enter your name so we know who to reply to.");
    await expect(page.locator("#e-email")).toHaveText("Enter an email like jane@company.com.");
    await expect(page.locator("#e-msg")).toHaveText("Tell us in a sentence or two what the software should do.");
    await expect(page.locator("#f-name")).toBeFocused();
    expect(calls).toBe(0);
  });

  test("a valid submit posts the project type and shows the confirmation", async ({ page }) => {
    let body: Record<string, string> | null = null;
    await page.route("**/api/contact", async (route) => {
      body = route.request().postDataJSON();
      await route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ success: true }) });
    });
    await gotoHome(page);
    await page.locator("#f-name").fill("Jane Ortiz");
    await page.locator("#f-email").fill("jane@ortizplumbing.test");
    await page.locator("#f-type").selectOption("AI Workforce (home services)");
    await page.locator("#f-msg").fill("We lose calls after 5pm.");
    await page.locator("#submitBtn").click();
    await expect(page.getByRole("heading", { name: "Note received." })).toBeVisible();
    await expect(page.locator("#doneEmail")).toHaveText("jane@ortizplumbing.test");
    expect(body).toMatchObject({ name: "Jane Ortiz", email: "jane@ortizplumbing.test", type: "AI Workforce (home services)" });
  });

  test("a server failure shows the alert and keeps what was typed", async ({ page }) => {
    await page.route("**/api/contact", (route) =>
      route.fulfill({ status: 500, contentType: "application/json", body: JSON.stringify({ error: "Failed to send message." }) }),
    );
    await gotoHome(page);
    await page.locator("#f-name").fill("Jane Ortiz");
    await page.locator("#f-email").fill("jane@ortizplumbing.test");
    await page.locator("#f-msg").fill("We lose calls after 5pm.");
    await page.locator("#submitBtn").click();
    await expect(page.locator("#formAlert")).toContainText("We couldn't send your note.");
    await expect(page.locator("#f-msg")).toHaveValue("We lose calls after 5pm.");
    await expect(page.locator("#submitBtn")).toBeEnabled();
  });
});

for (const theme of ["light", "dark"] as const) {
  test(`AC-4 no console errors or failed requests on the homepage (${theme})`, async ({ browser }) => {
    const context = await browser.newContext({ colorScheme: theme });
    const page = await context.newPage();
    const problems: string[] = [];
    page.on("console", (m) => {
      if (m.type() === "error" || m.type() === "warning") problems.push(`${m.type()}: ${m.text()}`);
    });
    page.on("pageerror", (e) => problems.push(`pageerror: ${e.message}`));
    page.on("requestfailed", (r) => problems.push(`requestfailed: ${r.url()}`));
    page.on("response", (r) => {
      if (r.status() >= 400) problems.push(`${r.status()}: ${r.url()}`);
    });
    await page.goto("/");
    await expect(page.locator("#tbStatusText")).not.toHaveText("Drawing system…");
    await page.mouse.wheel(0, 6000);
    await page.waitForTimeout(500);
    expect(problems).toEqual([]);
    await context.close();
  });
}

test.describe("NR checks", () => {
  test("NR-1 /api/contact still rejects a body missing name, email or message with 400", async ({ request }) => {
    const res = await request.post("/api/contact", { data: { name: "Jane", company: "Ortiz Plumbing" } });
    expect(res.status()).toBe(400);
    expect(await res.json()).toEqual({ error: "Name, email, and message are required." });
  });

  test("NR-1 /api/contact accepts the old body shape (no type) past validation", async ({ request }) => {
    const res = await request.post("/api/contact", {
      data: { name: "Jane", email: "jane@ortizplumbing.test", company: "", message: "Hello" },
    });
    // 200 where Resend is configured (dev-verified); 503 where it is not. Never 400 for the old shape.
    expect([200, 503]).toContain(res.status());
  });

  test("NR-2 the favicon is served and every Calendly link still points at the same booking page", async ({ page }) => {
    await page.goto("/");
    const icon = await page.request.get("/favicon.ico");
    expect(icon.status()).toBe(200);
    const hrefs = await page.locator('a[href^="https://calendly.com"]').evaluateAll((els) => els.map((e) => e.getAttribute("href")));
    expect(hrefs.length).toBeGreaterThanOrEqual(1);
    expect(new Set(hrefs)).toEqual(new Set([CALENDLY]));
  });
});

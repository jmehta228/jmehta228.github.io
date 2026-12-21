import { test, expect } from "@playwright/test";

const PAGES = [
    ["/", /Software Engineer/],
    ["/projects", /^Projects/],
    ["/resume", /^Resume/],
    ["/certifications", /^Certifications/],
    ["/project/tastesearch", /^TasteSearch/],
];

// Hydration mismatches and runtime errors show up as console errors/warnings.
test.beforeEach(async ({ page }) => {
    page.consoleProblems = [];
    page.on("console", (m) => { if (["error", "warning"].includes(m.type())) page.consoleProblems.push(m.text()); });
    page.on("pageerror", (e) => page.consoleProblems.push(e.message));
});
test.afterEach(async ({ page }) => {
    expect(page.consoleProblems, "console errors / warnings").toEqual([]);
});

for (const [path, title] of PAGES) {
    test(`loads ${path} directly with its own title and content`, async ({ page }) => {
        const res = await page.goto(path);
        expect(res.status()).toBe(200);
        await expect(page).toHaveTitle(title);
        await expect(page.locator("main#main")).toBeVisible();
        await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `https://jaisalkmehta.com${path}`);
    });
}

test("navigates between pages without a full reload", async ({ page }) => {
    await page.goto("/");
    await page.evaluate(() => { window.__marker = true; });
    await page.getByRole("link", { name: /Resume/ }).first().click();
    await expect(page).toHaveURL(/\/resume$/);
    await expect(page).toHaveTitle(/^Resume/);
    expect(await page.evaluate(() => window.__marker)).toBe(true);
    await expect(page.locator('.nav__link[href="/resume"]')).toHaveAttribute("aria-current", "page");
});

test("project filters update the cards and the count", async ({ page }) => {
    await page.goto("/projects");
    await expect(page.locator(".filters__count")).toHaveText("11 projects");
    await page.getByRole("button", { name: "Mobile" }).click();
    await expect(page.locator(".filters__count")).toHaveText("2 projects");
    await expect(page.locator(".project-card:visible")).toHaveCount(2);
    await page.getByRole("button", { name: "All", exact: true }).click();
    await expect(page.locator(".project-card:visible")).toHaveCount(11);
});

test("'Read more' expands a clamped project description", async ({ page }) => {
    await page.goto("/projects");
    const more = page.locator(".project-card .more:visible").first();
    await expect(more).toHaveText("Read more");
    await more.click();
    await expect(more).toHaveText("Show less");
    await expect(more).toHaveAttribute("aria-expanded", "true");
});

test("theme toggle switches and persists the theme", async ({ page }) => {
    await page.goto("/");
    const html = page.locator("html");
    const before = await html.getAttribute("data-theme");
    await page.locator(".theme-toggle").click();
    const after = await html.getAttribute("data-theme");
    expect(after).not.toBe(before);
    expect(await page.evaluate(() => localStorage.getItem("jmehta-theme"))).toBe(after);
    await page.reload();
    await expect(html).toHaveAttribute("data-theme", after);
});

test("command palette opens with Ctrl+K, filters and navigates", async ({ page }) => {
    await page.goto("/");
    await page.keyboard.press("Control+k");
    await expect(page.locator("dialog.palette")).toHaveAttribute("open", "");
    await page.keyboard.type("certif");
    await expect(page.locator(".palette__item").first()).toContainText("Certifications");
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/\/certifications$/);
});

test("mobile menu opens, navigates and closes", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 800 });
    await page.goto("/");
    await page.locator(".menu-btn").click();
    await expect(page.locator("#mobile-nav")).toHaveClass(/open/);
    await page.locator('.mobile-nav__link[href="/projects"]').click();
    await expect(page).toHaveURL(/\/projects$/);
    await expect(page.locator("#mobile-nav")).not.toHaveClass(/open/);
});

test("contact form posts to formsubmit and shows a success message", async ({ page }) => {
    await page.route("https://formsubmit.co/**", (route) => route.fulfill({ status: 200, contentType: "application/json", body: '{"success":"true"}' }));
    await page.goto("/");
    await page.locator("#cf-name").fill("Test User");
    await page.locator("#cf-email").fill("test@example.com");
    await page.locator("#cf-message").fill("Hello there");
    await page.getByRole("button", { name: /Send message/ }).click();
    await expect(page.locator(".form__status")).toHaveText("Thanks! Your message was sent.");
});

test("/#contact scrolls to the contact section", async ({ page }) => {
    await page.goto("/resume");
    await page.evaluate(() => { const a = document.createElement("a"); a.href = "/#contact"; a.id = "go"; a.textContent = "go"; document.body.append(a); });
    await page.locator("#go").click();
    await expect(page.locator("#contact")).toBeInViewport();
});

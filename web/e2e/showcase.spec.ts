import { expect, test } from "@playwright/test";

test("the public showcase presents the project without exposing a deployment site", async ({
  page,
}) => {
  await page.addInitScript(() => {
    localStorage.setItem("skip-the-trip:analytics-consent:v1", "declined");
  });
  await page.goto("/showcase");

  await expect(page).toHaveTitle("Project Showcase | Skip The Trip");
  await expect(
    page.getByRole("heading", { name: "Know before you go.", level: 1 }),
  ).toBeVisible();
  await expect(page.getByText("Illustrative data")).toBeVisible();
  const showcase = page.getByRole("main");
  await expect(showcase).not.toContainText(/HH5|skipthetrip\.info/i);
  await expect(
    showcase.locator('a[href*="HH5"], a[href^="mailto:"]'),
  ).toHaveCount(0);

  const bathroomIcons = page.locator(".showcase-example img");
  await expect(bathroomIcons).toHaveCount(3);
  await expect
    .poll(() =>
      bathroomIcons.evaluateAll((icons: HTMLImageElement[]) =>
        icons.every((icon) => icon.complete && icon.naturalWidth > 0),
      ),
    )
    .toBe(true);

  await page.setViewportSize({ width: 320, height: 812 });
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(320);

  await page.getByRole("link", { name: "Explore the architecture" }).click();
  await expect(page).toHaveURL("/showcase#architecture");
  await expect(page.getByText("React · TypeScript · Vite")).toBeVisible();
  await expect(page.getByText("Node.js · Fastify · Zod")).toBeVisible();
  await expect(page.getByText("PostgreSQL · Drizzle ORM")).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "How it runs" }),
  ).toBeVisible();

  await page.getByRole("link", { name: "Open the app" }).click();
  await expect(page).toHaveURL("/");
  await expect(
    page.getByRole("heading", { name: "How are you joining?" }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Project showcase" }).click();
  await expect(page).toHaveURL("/showcase");

  await page.goto("/promote");
  await expect(page).toHaveURL("/showcase");
  await expect(
    page.getByRole("link", { name: "Project showcase" }),
  ).toHaveAttribute("aria-current", "page");
});

import { expect, test } from "@playwright/test";

test("the project page can be shared directly and links back to the app", async ({
  page,
}) => {
  await page.addInitScript(() => {
    localStorage.setItem("skip-the-trip:analytics-consent:v1", "declined");
  });
  await page.goto("/promote");
  await expect(page).toHaveTitle("About the project | Skip The Trip");
  await expect(
    page.getByRole("heading", { name: "Know before you go.", level: 1 }),
  ).toBeVisible();
  await expect(page.getByText("Example", { exact: true })).toBeVisible();
  await expect(page.getByRole("link", { name: "View HH5" })).toHaveAttribute(
    "href",
    "/HH5",
  );
  await expect(
    page.getByRole("link", { name: "Send feedback" }),
  ).toHaveAttribute("href", "mailto:support@skipthetrip.info");
  const bathroomIcons = page.locator(".promote-example img");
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

  await page.getByRole("link", { name: "Open the app" }).click();
  await expect(page).toHaveURL("/");
  await expect(
    page.getByRole("heading", { name: "How are you joining?" }),
  ).toBeVisible();
  await page.getByRole("link", { name: "About the project" }).click();
  await expect(page).toHaveURL("/promote");
  await expect(page.getByRole("link", { name: "Privacy" })).toHaveAttribute(
    "href",
    "/privacy",
  );
});

import { expect, test } from "./fixtures";

test("settings persist across reloads", async ({ member }) => {
  const { page, username } = await member();
  const colorBlind = page.getByRole("switch", { name: "Color blind mode" });
  const motion = page.getByRole("switch", { name: "Reduce motion" });

  await page.goto(`/user/${username}/settings/accessibility`);
  await colorBlind.click();
  await expect(page.locator("html")).toHaveAttribute("data-color-blind", "true");
  await page.reload();
  await expect(colorBlind).toBeChecked();

  await motion.click();
  await expect(motion).toBeChecked();
  await motion.click();
  await expect(motion).not.toBeChecked();
});

test("a renamed user's old address leads to the new one", async ({ member }) => {
  const { page, username } = await member();
  const renamed = `${username}x`;

  await page.goto(`/user/${username}/settings`);
  await page.locator("#username").click();
  await page.getByRole("textbox", { name: "Username" }).fill(renamed);
  await page.getByRole("button", { name: "Save" }).click();
  await expect(page).toHaveURL(`/user/${renamed}/settings`);

  await page.goto(`/user/${username}`);
  await expect(page).toHaveURL(`/user/${renamed}`);
});

test("pages fit a phone screen", async ({ member }) => {
  const { page, username } = await member();
  const settings = [
    "",
    "/privacy",
    "/security",
    "/prefrences",
    "/saftey",
    "/accessibility",
  ];
  const paths = [
    "/",
    "/premium",
    "/room/join",
    "/suggestions",
    "/suggestions/new",
    ...["", "/edit", "/friends", "/friends/incomming", "/friends/outgoing"].map(
      (sub) => `/user/${username}${sub}`,
    ),
    ...settings.map((sub) => `/user/${username}/settings${sub}`),
  ];

  for (const path of paths) {
    await page.goto(path);
    await expect(page.locator("main").first()).toBeVisible();
    const width = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(width, path).toBeLessThanOrEqual(390);
  }
});

test("password, data and preference settings work", async ({ member }) => {
  const { page, username } = await member();
  const open = (name: string) => page.getByRole("button", { name }).first().click();

  await page.goto(`/user/${username}/settings/prefrences`);
  for (const name of ["Sound effects", "Vibration"]) {
    const control = page.getByRole("switch", { name });
    const before = await control.isChecked();
    await control.click();
    await expect(control).toBeChecked({ checked: !before });
    await page.reload();
    await expect(control).toBeChecked({ checked: !before });
  }

  await page.goto(`/user/${username}/settings/privacy`);
  const invitations = page.getByRole("switch", { name: "Allow invitations" });
  await invitations.click();
  await expect(invitations).not.toBeChecked();

  await page.goto(`/user/${username}/settings`);
  await open("Download my data");
  const download = page.waitForEvent("download");
  await page.getByRole("button", { name: "Download", exact: true }).click();
  expect((await download).suggestedFilename()).toContain(".json");

  await page.goto(`/user/${username}/settings/security`);
  await open("Change password");
  await page.getByLabel("Current password").fill("correct-horse-42");
  await page.getByLabel("New password", { exact: true }).fill("new-password-43");
  await page.getByLabel("Confirm new password").fill("new-password-43");
  await page.getByRole("button", { name: "Save" }).click();
  await expect(page.getByText("Password changed")).toBeVisible();
});

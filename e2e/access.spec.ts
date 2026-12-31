import { expect, PASSWORD, test } from "./fixtures";

test("guests are gated and invalid addresses are handled", async ({ visitor }) => {
  const page = await visitor();
  const cases = [
    ["/solo", "Create an account first"],
    ["/room/host", "Login or create"],
    ["/suggestions/new", "Login or create"],
    ["/moderation", "Members only"],
    ["/nope", "Page not found"],
    ["/room/abc", "Page not found"],
    ["/user/nobody_here", "This user does not exist"],
  ];

  for (const [path, text] of cases) {
    await page.goto(path);
    await expect(page.getByText(text)).toBeVisible();
  }
});

test("logging out updates the navbar, and signing in works", async ({ member }) => {
  const { page } = await member();
  const other = await member();
  const account = page.getByRole("button", { name: "Account" });

  await account.click();
  await page.getByRole("menuitem", { name: "Log out" }).click();
  await page.getByRole("button", { name: "Log out" }).click();
  await account.click();
  await page.getByRole("menuitem", { name: "Login" }).click();

  await page.getByLabel(/Username|Email/i).fill(other.username);
  await page.getByLabel("Password", { exact: true }).fill(PASSWORD);
  await page.getByRole("button", { name: /^(Login|Sign in)$/i }).click();
  await expect(page).toHaveURL("/");
});

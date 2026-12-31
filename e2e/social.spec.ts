import { expect, test } from "./fixtures";

test("friend request, block, report and unblock", async ({ member }) => {
  const a = await member();
  const b = await member();
  const button = (name: string) => a.page.getByRole("button", { name, exact: true });
  const more = async (item: string) => {
    await button("More actions").click();
    await a.page.getByRole("menuitem", { name: item }).click();
  };

  await test.step("request and accept", async () => {
    await a.page.goto(`/user/${b.username}`);
    await button("Add friend").click();
    await expect(button("Cancel request")).toBeVisible();

    await b.page.goto(`/user/${b.username}/friends/incomming`);
    await b.page.getByRole("button", { name: "Accept request" }).click();
    await b.page.goto(`/user/${b.username}/friends`);
    await expect(b.page.getByText(`@${a.username}`)).toBeVisible();
  });

  await test.step("block and report", async () => {
    await a.page.reload();
    await more("Block user");
    await button("Block").click();
    await expect(button("Unblock")).toBeVisible();

    await b.page.goto(`/user/${a.username}`);
    await expect(b.page.getByText("This user does not exist")).toBeVisible();

    await more("Report user");
    await button("Send report").click();
    await expect(a.page.getByText("Report sent")).toBeVisible();
  });

  await test.step("manage from the safety modals", async () => {
    await a.page.goto(`/user/${a.username}/settings/saftey`);
    await a.page.getByRole("button", { name: "Blocked accounts" }).click();
    await a.page.getByRole("button", { name: `Unblock ${b.username}` }).click();
    await expect(a.page.getByText("You haven’t blocked anyone.")).toBeVisible();
    await button("Done").click();

    await a.page.getByRole("button", { name: "Reported accounts" }).click();
    await a.page
      .getByRole("button", { name: `Withdraw your report of ${b.username}` })
      .click();
    await expect(a.page.getByText("You haven’t reported anyone.")).toBeVisible();
  });
});

test("a puzzle without figures is completed by a moderator and approved", async ({
  member,
}) => {
  const { page } = await member();
  const { page: admin } = await member({ admin: true });
  // Unique, so the test can run again on the same database
  const question = `How much of cucumber ${Date.now()} is water?`;

  await page.goto("/suggestions");
  await page.getByRole("button", { name: "New suggestion" }).click();
  await page.getByLabel("Prompt").fill(question);
  await page.getByLabel("Slice 1").fill("Water");
  await page.getByLabel("Slice 2").fill("Rest");
  await page.getByRole("button", { name: "Submit for review" }).click();
  await expect(page).toHaveURL("/suggestions");

  await admin.goto("/moderation");
  await expect(admin.getByRole("link", { name: "Puzzles" })).toBeVisible();
  await expect(admin.getByText(question)).toBeVisible();
  // Suggestions left over from earlier runs are older, so the newest is last
  await expect(admin.getByRole("button", { name: "Approve" }).last()).toBeDisabled();
  await admin.getByRole("button", { name: "Edit" }).last().click();
  await admin.getByLabel("Percent").nth(0).fill("95.5");
  await admin.getByLabel("Percent").nth(1).fill("4.5");
  await admin.getByRole("button", { name: "Save" }).click();
  await admin.getByRole("button", { name: "Approve" }).last().click();
  await expect(admin.getByText(question)).toHaveCount(0);

  await admin.getByRole("link", { name: "Users" }).click();
  await expect(admin).toHaveURL("/moderation/users");
  await expect(admin.getByText("Review reported users")).toBeVisible();
});

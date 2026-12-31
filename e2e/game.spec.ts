import { expect, test } from "./fixtures";

test("a guest finishes the daily and is offered premium", async ({ visitor }) => {
  const page = await visitor();
  await page.goto("/daily");

  for (let round = 0; round < 5; round++) {
    await page.getByRole("button", { name: "Lock it in" }).click();
    await page.getByRole("button", { name: /Continue|View results/ }).click();
  }

  await expect(page.getByRole("button", { name: "Get Premium" })).toBeVisible();
  await page.goto("/");
  await expect(page.getByTitle("Daily: see today’s results")).toBeVisible();
});

test("when solo time runs out, the chart is submitted and scored", async ({
  member,
  db,
}) => {
  const { page, username } = await member({ premium: true });
  await page.clock.install();
  await page.goto("/solo");
  await expect(page.getByRole("timer")).toBeVisible();

  await page.clock.fastForward(61_000);
  await page.clock.runFor(1000);
  await expect(page.getByRole("button", { name: "Continue" })).toBeVisible();

  const user = await db.collection("users").findOne({ username });
  const round = await db.collection("rounds").findOne({ userId: user?._id, index: 0 });
  expect(round?.status).toBe("submitted");
});

test("an expired guest session recovers without a refresh", async ({ visitor }) => {
  const page = await visitor();
  await page.goto("/daily");
  await expect(page.getByRole("timer")).toBeVisible();

  await page.context().clearCookies();
  await page.getByRole("button", { name: "Lock it in" }).click();
  await expect(page.getByRole("timer")).toBeVisible();
});

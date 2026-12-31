import type { Page } from "@playwright/test";

import { expect, test, type Member } from "./fixtures";

const button = (page: Page, name: string | RegExp) =>
  page.getByRole("button", { name, exact: typeof name === "string" });

async function leaveRoom(page: Page) {
  await button(page, "Leave room").click();
  await button(page, "Leave").click();
  await expect(page).toHaveURL("/room/join");
  // Long enough for a wrong redirect back into the room to happen
  await page.waitForTimeout(3000);
  await expect(page).toHaveURL("/room/join");
}

// A room with one round, so a whole match stays quick
async function createRoom({ page }: Member) {
  const response = await page.request.post("/api/v1/rooms", {
    data: { rounds: 1 },
  });
  expect(response.status(), await response.text()).toBe(201);
  const code: string = (await response.json()).data.room.code;

  await page.goto(`/room/${code}/lobby`);
  return code;
}

test("a match shows its last result, returns to the same room and can restart", async ({
  member,
  visitor,
}) => {
  const owner = await member();
  const host = owner.page;
  const guest = await visitor();
  const code = await createRoom(owner);

  await guest.goto("/room/join");
  await guest.locator("#room-join-code").fill(code);
  await guest.waitForURL(`**/room/${code}/lobby`);

  for (let match = 0; match < 2; match++) {
    await test.step(`match ${match + 1}`, async () => {
      await button(host, "Start").click();
      for (const page of [host, guest]) {
        await expect(page.getByRole("timer")).toBeVisible();
      }
      await button(guest, "Lock it in").click();
      await button(host, "Lock it in").click();

      for (const page of [host, guest]) {
        await button(page, "View results").click();
        await expect(page).toHaveURL(`/room/${code}/results`);
      }
      for (const page of [host, guest]) {
        await page.getByRole("link", { name: "Players" }).click();
        await expect(page).toHaveURL(`/room/${code}/lobby`);
      }
    });
  }
});

test("a lone lobby is dismissed when its time runs out", async ({ member, db }) => {
  const owner = await member();
  const code = await createRoom(owner);

  await expect(button(owner.page, "Start")).toBeVisible();
  await db.collection("rooms").updateOne({ code }, { $set: { expiresAt: new Date() } });

  await expect(owner.page.getByText("The room was dismissed")).toBeVisible();
  await expect(owner.page).toHaveURL("/room/join");
});

test("a full lobby starts by itself when its time runs out", async ({
  member,
  visitor,
  db,
}) => {
  const owner = await member();
  const guest = await visitor();
  const code = await createRoom(owner);
  await guest.goto(`/room/${code}/lobby`);
  await expect(button(owner.page, "Start")).toBeEnabled();

  await db.collection("rooms").updateOne({ code }, { $set: { expiresAt: new Date() } });

  for (const page of [owner.page, guest]) {
    await expect(page.getByRole("timer")).toBeVisible();
  }
});

test("a friend is invited and accepts from the friends page", async ({ member }) => {
  const owner = await member();
  const friend = await member();
  const code = await createRoom(owner);
  const id = async (who: Member) =>
    (await (await who.page.request.get("/api/v1/user/me")).json()).data.id;

  await owner.page.request.post(`/api/v1/social/requests/${await id(friend)}`);
  await friend.page.request.post(`/api/v1/social/requests/${await id(owner)}/accept`);

  await button(owner.page, "Invite friends").click();
  await button(owner.page, `Invite ${friend.username}`).click();
  await expect(owner.page.getByText("Invitation sent")).toBeVisible();

  await friend.page.goto(`/user/${friend.username}/friends`);
  await button(friend.page, "Accept invitation").click();
  await expect(friend.page).toHaveURL(`/room/${code}/lobby`);
});

test("a host who leaves the lobby can host again", async ({ member }) => {
  const { page } = await member();

  for (let attempt = 0; attempt < 2; attempt++) {
    await page.goto("/room/host");
    await button(page, "Create").click();
    await page.waitForURL(/\/lobby/);
    await leaveRoom(page);
  }
});

test("players are told when they are promoted or kicked", async ({ member }) => {
  const owner = await member();
  const other = await member();
  const code = await createRoom(owner);
  await other.page.goto(`/room/${code}/lobby`);
  await expect(button(owner.page, "Start")).toBeEnabled();

  const choose = async (page: Page, name: string, item: string) => {
    await button(page, `Actions for ${name}`).click();
    await page.getByRole("menuitem", { name: item }).click();
  };

  await choose(owner.page, other.username, "Promote");
  await expect(other.page.getByText("You are now the host")).toBeVisible();

  await choose(other.page, owner.username, "Kick");
  await button(other.page, "Remove").click();
  await expect(owner.page.getByText("You were removed from the room")).toBeVisible();
  await expect(owner.page).toHaveURL("/room/join");
});

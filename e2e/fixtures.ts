import { test as base, expect, type Page } from "@playwright/test";
import { MongoClient, type Db } from "mongodb";

export { expect };

export interface Member {
  page: Page;
  username: string;
}

interface MemberOptions {
  premium?: boolean;
  admin?: boolean;
}

export const PASSWORD = "correct-horse-42";

interface Fixtures {
  // A fresh browser with its own cookies, as a visitor
  visitor: () => Promise<Page>;
  // A fresh browser signed in to a new account
  member: (options?: MemberOptions) => Promise<Member>;
}

interface WorkerFixtures {
  db: Db;
}

export const test = base.extend<Fixtures, WorkerFixtures>({
  db: [
    async ({}, use) => {
      // Only ever point this at a disposable database
      const name = process.env.MONGODB_NAME;

      if (!name) {
        throw new Error("Set MONGODB_NAME to the disposable database the API is using");
      }

      const client = await MongoClient.connect(
        process.env.MONGODB_URI ?? "mongodb://127.0.0.1:27017",
      );
      await use(client.db(name));
      await client.close();
    },
    { scope: "worker" },
  ],

  visitor: async ({ browser, contextOptions, baseURL, viewport }, use) => {
    const pages: Page[] = [];
    const errors: string[] = [];

    await use(async () => {
      const context = await browser.newContext({
        ...contextOptions,
        baseURL,
        viewport,
      });
      const page = await context.newPage();

      page.on("pageerror", (error) => errors.push(error.message));
      pages.push(page);
      return page;
    });

    await Promise.all(pages.map((page) => page.context().close()));
    expect(errors, "uncaught page errors").toEqual([]);
  },

  member: async ({ visitor, db }, use) => {
    await use(async ({ premium, admin } = {}) => {
      const page = await visitor();
      const username = `u${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
      const response = await page.request.post("/api/v1/auth/register", {
        data: { username, email: `${username}@example.com`, password: PASSWORD },
      });
      expect(response.status(), await response.text()).toBe(201);

      const changes = {
        ...(premium && { premiumUntil: new Date(Date.now() + 86_400_000) }),
        ...(admin && { role: "admin" }),
      };
      if (premium || admin) {
        await db.collection("users").updateOne({ username }, { $set: changes });
      }

      await page.goto("/");
      // What the sign-in screen stores, so an expired session asks to sign in again
      await page.evaluate(() => localStorage.setItem("pc-member", "1"));
      await page.reload();
      return { page, username };
    });
  },
});

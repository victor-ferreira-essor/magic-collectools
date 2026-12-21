import { randomUUID } from "node:crypto";

import type { Page } from "@playwright/test";

import messages from "../../src/messages/pt-BR.json" with { type: "json" };
import { waitForMail } from "../support/mailpit";

import { expect } from "./fixtures";

const { Account, Emails } = messages;
export const PASSWORD = "senha-original-123";

export function newPerson() {
  const id = randomUUID().slice(0, 8);
  return { username: `Pessoa_${id}`, email: `${id}@example.com`, password: PASSWORD };
}
export type Person = ReturnType<typeof newPerson>;

export async function signUp(page: Page, person: Person) {
  await page.goto("/criar-conta");
  await page.getByLabel(Account.fields.username).fill(person.username);
  await page.getByLabel(Account.fields.email).fill(person.email);
  await page.getByLabel(Account.fields.password).fill(person.password);
  await page.getByRole("button", { name: Account.signUp.submit }).click();
}

export async function signIn(page: Page, { email }: Person, password = PASSWORD) {
  await page.getByLabel(Account.fields.email).fill(email);
  await page.getByLabel(Account.fields.password).fill(password);
  await page.getByRole("button", { name: Account.signIn.submit }).click();
}

/** Cria uma conta confirmada e entra nela. */
export async function enterAsNewPerson(page: Page) {
  const person = newPerson();
  await signUp(page, person);
  await expect(heading(page)).toHaveText(Account.signUp.doneTitle);
  await page.goto((await waitForMail(person.email, Emails.verifyEmail.subject)).link);
  await signIn(page, person);
  await expect(page).toHaveURL("/colecao");
  return person;
}

export const heading = (page: Page) => page.getByRole("heading", { level: 1 });

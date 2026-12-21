import { expect, test } from "@playwright/test";

import messages from "../../src/messages/pt-BR.json" with { type: "json" };

test("a página inicial abre em pt-BR e cabe na tela", async ({ page }) => {
  await page.goto("/");

  await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
  await expect(page).toHaveTitle(messages.App.name);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(messages.Home.title);

  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBe(0);
});

test("um endereço inexistente mostra a página de erro em pt-BR", async ({ page }) => {
  const response = await page.goto("/nao-existe");

  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(messages.NotFound.title);
  await page.getByRole("link", { name: messages.NotFound.backHome }).click();
  await expect(page).toHaveURL("/");
});

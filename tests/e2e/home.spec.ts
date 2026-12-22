import messages from "../../src/messages/pt-BR.json" with { type: "json" };

import { expect, test } from "./fixtures";

const pages = {
  "/": messages.Home.title,
  "/criar-conta": messages.Account.signUp.title,
  "/entrar": messages.Account.signIn.title,
  "/esqueci-senha": messages.Account.forgot.title,
  "/redefinir-senha?token=x": messages.Account.reset.title,
  "/offline": messages.Offline.title,
};

for (const [path, title] of Object.entries(pages)) {
  test(`${path} abre em pt-BR e cabe na tela`, async ({ page }) => {
    await page.goto(path);

    await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
    await expect(page).toHaveTitle(new RegExp(messages.App.name));
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(title);

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBe(0);
  });
}

test("um endereço inexistente mostra a página de erro em pt-BR", async ({ page }) => {
  const response = await page.goto("/nao-existe");

  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(messages.NotFound.title);
  await page.getByRole("link", { name: messages.NotFound.backHome }).click();
  await expect(page).toHaveURL("/");
});

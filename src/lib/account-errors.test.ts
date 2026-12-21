import { describe, expect, it } from "vitest";

import { checkEmail, checkNewPassword, checkUsername, toAccountError } from "./account-errors";

describe("toAccountError", () => {
  it.each([
    [{ status: 429 }, "tooMany"],
    [{ status: 400, code: "USERNAME_IS_ALREADY_TAKEN" }, "usernameTaken"],
    [{ status: 401, code: "INVALID_EMAIL_OR_PASSWORD" }, "badCredentials"],
    [{ status: 500, code: "ALGO_NOVO" }, "generic"],
    [{}, "generic"],
  ])("%j vira %s", (error, expected) => {
    expect(toAccountError(error)).toBe(expected);
  });
});

describe("validação dos campos", () => {
  it.each(["", "sem-arroba", "a@b", "a b@c.com"])("recusa o e-mail %j", (email) => {
    expect(checkEmail(email)).toBe("invalidEmail");
  });

  it.each([
    ["ab", "usernameLength"],
    ["a".repeat(31), "usernameLength"],
    ["joão", "usernameInvalid"],
    ["com espaço", "usernameInvalid"],
    ["Victor_1.x", undefined],
  ])("nome de usuário %j: %s", (username, expected) => {
    expect(checkUsername(username)).toBe(expected);
  });

  it.each([
    ["1234567", "passwordShort"],
    ["a".repeat(129), "passwordLong"],
    ["12345678", undefined],
  ])("senha %j: %s", (password, expected) => {
    expect(checkNewPassword(password)).toBe(expected);
  });
});

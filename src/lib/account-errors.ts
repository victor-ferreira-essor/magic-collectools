import type messages from "@/messages/pt-BR.json";

import {
  isValidUsername,
  PASSWORD_MAX,
  PASSWORD_MIN,
  USERNAME_MAX,
  USERNAME_MIN,
} from "./account-rules";

/** Chave em `Errors` no catálogo de textos. */
export type AccountError = keyof typeof messages.Errors;

const byCode: Record<string, AccountError> = {
  INVALID_EMAIL: "invalidEmail",
  VALIDATION_ERROR: "invalidEmail",
  USERNAME_IS_ALREADY_TAKEN: "usernameTaken",
  USERNAME_TOO_SHORT: "usernameLength",
  USERNAME_TOO_LONG: "usernameLength",
  INVALID_USERNAME: "usernameInvalid",
  PASSWORD_TOO_SHORT: "passwordShort",
  PASSWORD_TOO_LONG: "passwordLong",
  INVALID_EMAIL_OR_PASSWORD: "badCredentials",
  EMAIL_NOT_VERIFIED: "emailNotVerified",
  INVALID_TOKEN: "badLink",
  TOKEN_EXPIRED: "badLink",
  // Acontece quando dois cadastros disputam o mesmo nome ao mesmo tempo.
  FAILED_TO_CREATE_USER: "signUpFailed",
};

/** Traduz o erro da API; a resposta 429 não traz código. */
export function toAccountError(error: { status?: number; code?: string }): AccountError {
  if (error.status === 429) return "tooMany";
  return byCode[error.code ?? ""] ?? "generic";
}

export function checkEmail(email: string): AccountError | undefined {
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return "invalidEmail";
}

export function checkUsername(username: string): AccountError | undefined {
  if (username.length < USERNAME_MIN || username.length > USERNAME_MAX) return "usernameLength";
  if (!isValidUsername(username)) return "usernameInvalid";
}

export function checkNewPassword(password: string): AccountError | undefined {
  if (password.length < PASSWORD_MIN) return "passwordShort";
  if (password.length > PASSWORD_MAX) return "passwordLong";
}

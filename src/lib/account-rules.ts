// Regras de conta usadas pelo servidor e pelos formulários.
export const USERNAME_MIN = 3;
export const USERNAME_MAX = 30;
export const PASSWORD_MIN = 8;
export const PASSWORD_MAX = 128;

export const isValidUsername = (username: string) => /^[a-zA-Z0-9_.]+$/.test(username);

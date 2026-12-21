import "server-only";

import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { APIError, createAuthMiddleware, isAPIError } from "better-auth/api";
import { nextCookies } from "better-auth/next-js";
import { username } from "better-auth/plugins";

import {
  isValidUsername,
  PASSWORD_MAX,
  PASSWORD_MIN,
  USERNAME_MAX,
  USERNAME_MIN,
} from "@/lib/account-rules";

import { getDb } from "./db";
import { parseEnv } from "./env";
import { sendAccountMail } from "./mail";

const DAY = 60 * 60 * 24;

function createAuth() {
  const env = parseEnv(process.env);

  return betterAuth({
    secret: env.BETTER_AUTH_SECRET,
    baseURL: env.BETTER_AUTH_URL,
    database: prismaAdapter(getDb(), { provider: "postgresql", transaction: true }),

    emailAndPassword: {
      enabled: true,
      requireEmailVerification: true,
      minPasswordLength: PASSWORD_MIN,
      maxPasswordLength: PASSWORD_MAX,
      resetPasswordTokenExpiresIn: 60 * 60,
      revokeSessionsOnPasswordReset: true,
      sendResetPassword: ({ user, url }) =>
        sendAccountMail("resetPassword", user.email, user.name, url),
      // O cadastro responde igual para e-mail já usado; só o dono da conta fica sabendo.
      onExistingUserSignUp: ({ user }) =>
        sendAccountMail("existingAccount", user.email, user.name, `${env.BETTER_AUTH_URL}/entrar`),
    },
    emailVerification: {
      sendOnSignUp: true,
      expiresIn: 60 * 60,
      sendVerificationEmail: ({ user, url }) =>
        sendAccountMail("verifyEmail", user.email, user.name, url),
    },
    // Quem ler o banco não consegue usar um link de recuperação ainda válido.
    verification: { storeIdentifier: "hashed" },
    session: { expiresIn: 30 * DAY, updateAge: DAY },

    // Só e-mail e senha no MVP: login por nome de usuário e por contas externas ficam desligados.
    disabledPaths: ["/sign-in/username", "/sign-in/social", "/is-username-available"],
    plugins: [
      username({
        minUsernameLength: USERNAME_MIN,
        maxUsernameLength: USERNAME_MAX,
        usernameValidator: isValidUsername,
      }),
      nextCookies(), // precisa ser o último
    ],
    hooks: {
      before: createAuthMiddleware(async (ctx) => {
        if (ctx.path !== "/sign-up/email") return;
        if (typeof ctx.body?.username !== "string") {
          throw new APIError("BAD_REQUEST", { code: "INVALID_USERNAME" });
        }
        return { context: { body: { ...ctx.body, name: ctx.body.username, image: undefined } } };
      }),
    },

    rateLimit: {
      enabled: true,
      storage: "database",
      customRules: {
        "/sign-in/email": { window: 60, max: 10 },
        "/sign-up/email": { window: 60, max: 5 },
        // Só redireciona, e o limite gravaria no banco o endereço com o token.
        "/reset-password/*": false,
      },
    },
    advanced: {
      // Explícito porque a biblioteca desliga esta proteção ao detectar testes.
      disableOriginCheck: false,
      // O cliente pode forjar X-Forwarded-For. Sem um cabeçalho confiável configurado,
      // o limite vale para todos os acessos somados, e não por IP.
      ipAddress: { ipAddressHeaders: env.TRUSTED_IP_HEADER ? [env.TRUSTED_IP_HEADER] : [] },
      // Não espera o SMTP: a demora revelaria se o e-mail tem conta.
      backgroundTasks: {
        handler: (task) => {
          task.catch((error: unknown) => {
            const reason = error instanceof Error ? error.name : "erro desconhecido";
            console.error("Falha ao enviar e-mail de conta:", reason);
          });
        },
      },
    },
    // Mensagens e detalhes de erros do banco podem trazer e-mails e dados da consulta:
    // registra só o tipo do erro, e nada sobre recusas esperadas, como senha errada.
    onAPIError: {
      onError: (error) => {
        if (isAPIError(error) && error.statusCode < 500) return;
        console.error("[contas]", error instanceof Error ? error.name : "erro desconhecido");
      },
    },
    logger: {
      level: "error",
      log: (_level, message) => console.error("[contas]", message),
    },
    telemetry: { enabled: false },
  });
}

type Auth = ReturnType<typeof createAuth>;

const globalForAuth = globalThis as typeof globalThis & { auth?: Auth };

/** Criado no primeiro uso, porque o build do Next importa as rotas sem ter ambiente. */
export function getAuth(): Auth {
  globalForAuth.auth ??= createAuth();
  return globalForAuth.auth;
}

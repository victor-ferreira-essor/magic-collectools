import { randomUUID } from "node:crypto";

import { afterAll, beforeEach, describe, expect, it, vi } from "vitest";

import { GET as getCollection } from "@/app/api/colecao/route";
import { GET as getAccount } from "@/app/api/conta/route";
import messages from "@/messages/pt-BR.json";
import { getAuth } from "@/server/auth";
import { getDb } from "@/server/db";

import { TEST_IP_HEADER } from "../support/env";
import { mailsTo, waitForMail } from "../support/mailpit";

const baseURL = () => process.env.BETTER_AUTH_URL!;
const PASSWORD = "senha-original-123";
const NEW_PASSWORD = "outra-senha-de-teste";

let ip = "";

function request(path: string, init: { body?: object; cookie?: string; headers?: object } = {}) {
  return new Request(new URL(path, baseURL()), {
    method: init.body ? "POST" : "GET",
    headers: {
      origin: baseURL(),
      [TEST_IP_HEADER]: ip,
      ...(init.body && { "content-type": "application/json" }),
      ...(init.cookie && { cookie: init.cookie }),
      ...init.headers,
    },
    body: init.body && JSON.stringify(init.body),
  });
}

const call = (path: string, init?: Parameters<typeof request>[1]) =>
  getAuth().handler(request(`/api/auth${path}`, init));

function newPerson() {
  const id = randomUUID().slice(0, 8);
  return { username: `Pessoa_${id}`, email: `${id}@example.com`, password: PASSWORD };
}
type Person = ReturnType<typeof newPerson>;

const signUp = (person: Partial<Person>) =>
  call("/sign-up/email", {
    body: { name: "ignorado", callbackURL: "/entrar?confirmado=1", ...person },
  });

const signIn = ({ email }: Person, password = PASSWORD) =>
  call("/sign-in/email", { body: { email, password } });

const cookieOf = (response: Response) =>
  response.headers
    .getSetCookie()
    .map((cookie) => cookie.split(";")[0])
    .join("; ");

const verifySubject = messages.Emails.verifyEmail.subject;
const resetSubject = messages.Emails.resetPassword.subject;

async function follow(link: string) {
  return getAuth().handler(request(link));
}

async function newVerifiedPerson() {
  const person = newPerson();
  expect((await signUp(person)).status).toBe(200);
  await follow((await waitForMail(person.email, verifySubject)).link);
  return person;
}

async function requestReset({ email }: Person, position = 0) {
  await call("/request-password-reset", { body: { email, redirectTo: "/redefinir-senha" } });
  const { link } = await waitForMail(email, resetSubject, position);
  const location = (await follow(link)).headers.get("location")!;
  return new URL(location, baseURL()).searchParams.get("token")!;
}

const reset = (token: string, newPassword = NEW_PASSWORD) =>
  call("/reset-password", { body: { token, newPassword } });

beforeEach(async () => {
  // Um IP por teste, para o limite de tentativas de um não afetar o outro.
  ip = `2001:db8:${randomUUID().slice(0, 4)}:${randomUUID().slice(0, 4)}::1`;
});

afterAll(async () => {
  await getDb().$disconnect();
});

describe("cadastro", () => {
  it("guarda a conta com o nome de usuário normalizado e a grafia escolhida", async () => {
    const person = newPerson();
    expect((await signUp(person)).status).toBe(200);

    const user = await getDb().user.findUniqueOrThrow({ where: { email: person.email } });
    expect(user).toMatchObject({
      username: person.username.toLowerCase(),
      displayUsername: person.username,
      name: person.username,
      emailVerified: false,
    });
  });

  it("recusa nome de usuário já usado, mesmo com outra caixa de letras (CA-AUT-02)", async () => {
    const person = newPerson();
    await signUp(person);

    const other = { ...newPerson(), username: person.username.toUpperCase() };
    const response = await signUp(other);

    expect(response.status).toBe(400);
    expect(await response.json()).toMatchObject({ code: "USERNAME_IS_ALREADY_TAKEN" });
    expect(await getDb().user.count({ where: { email: other.email } })).toBe(0);
  });

  it("cria só uma conta quando dois cadastros disputam o mesmo nome", async () => {
    const { username } = newPerson();
    const responses = await Promise.all([
      signUp({ ...newPerson(), username }),
      signUp({ ...newPerson(), username: username.toUpperCase() }),
    ]);

    expect(responses.filter((response) => response.ok)).toHaveLength(1);
    expect(await getDb().user.count({ where: { username: username.toLowerCase() } })).toBe(1);
  });

  it("tem índice único em username no próprio banco", async () => {
    const create = (id: string) =>
      getDb().user.create({
        data: { id, username: `indice-${ip}`, name: "x", email: `${id}@example.com` },
      });
    await create(randomUUID());

    await expect(create(randomUUID())).rejects.toMatchObject({ code: "P2002" });
  });

  it("não revela que o e-mail já tem conta, mas avisa o dono", async () => {
    const person = newPerson();
    const first = await signUp(person);
    const second = await signUp({ ...newPerson(), email: person.email });

    expect(second.status).toBe(first.status);
    const [a, b] = [await first.json(), await second.json()];
    expect(Object.keys(b.user).sort()).toEqual(Object.keys(a.user).sort());
    await waitForMail(person.email, messages.Emails.existingAccount.subject);
    expect(await getDb().user.count({ where: { email: person.email } })).toBe(1);
  });

  it.each([
    ["sem nome de usuário", { username: undefined }],
    ["nome de usuário com espaço", { username: "com espaço" }],
    ["senha curta", { password: "1234567" }],
  ])("recusa cadastro %s", async (_case, change) => {
    const person = { ...newPerson(), ...change };
    expect((await signUp(person)).ok).toBe(false);
    expect(await getDb().user.count({ where: { email: person.email } })).toBe(0);
  });
});

describe("confirmação de e-mail", () => {
  it("recusa o login antes e aceita depois (CA-AUT-01)", async () => {
    const person = newPerson();
    await signUp(person);

    const before = await signIn(person);
    expect(before.status).toBe(403);
    expect(await before.json()).toMatchObject({ code: "EMAIL_NOT_VERIFIED" });
    expect(before.headers.getSetCookie()).toEqual([]);

    const response = await follow((await waitForMail(person.email, verifySubject)).link);
    expect(response.headers.get("location")).toBe("/entrar?confirmado=1");
    expect((await signIn(person)).status).toBe(200);
  });

  it("reenvia o link, sem revelar se a conta existe", async () => {
    const person = newPerson();
    await signUp(person);
    await waitForMail(person.email, verifySubject);

    const resend = (email: string) =>
      call("/send-verification-email", { body: { email, callbackURL: "/entrar?confirmado=1" } });
    const known = await resend(person.email);
    const unknown = await resend("ninguem@example.com");

    expect([unknown.status, await unknown.json()]).toEqual([known.status, await known.json()]);
    await follow((await waitForMail(person.email, verifySubject, 1)).link);
    expect((await signIn(person)).status).toBe(200);
  });

  it("recusa um link adulterado", async () => {
    const person = newPerson();
    await signUp(person);
    const { link } = await waitForMail(person.email, verifySubject);
    const url = new URL(link);
    url.searchParams.set("token", `${url.searchParams.get("token")}x`);

    const response = await follow(url.href);

    expect(response.headers.get("location")).toMatch(/error=/);
    expect((await signIn(person)).status).toBe(403);
  });
});

describe("sessão", () => {
  const accountStatus = async (cookie?: string) =>
    (await getAccount(request("/api/conta", { cookie }))).status;

  it("protege a API sem sessão, sem depender de redirecionamento", async () => {
    const response = await getAccount(request("/api/conta"));

    expect(response.status).toBe(401);
    expect(await response.json()).toEqual({ code: "UNAUTHORIZED" });
    expect(await accountStatus("better-auth.session_token=forjado.assinatura")).toBe(401);
  });

  it("entrega a coleção só ao dono da sessão, sem permitir cache", async () => {
    expect((await getCollection(request("/api/colecao"))).status).toBe(401);

    const person = await newVerifiedPerson();
    const cookie = cookieOf(await signIn(person));
    const response = await getCollection(request("/api/colecao", { cookie }));
    const { id } = await getDb().user.findUniqueOrThrow({ where: { email: person.email } });

    expect(response.headers.get("cache-control")).toBe("no-store");
    expect(await response.json()).toMatchObject({ userId: id, cards: [] });
  });

  it("usa cookie HttpOnly e SameSite=Lax por 30 dias", async () => {
    const response = await signIn(await newVerifiedPerson());
    const cookie = response.headers.getSetCookie().find((value) => value.includes("session_token"));

    expect(cookie).toMatch(/HttpOnly/i);
    expect(cookie).toMatch(/SameSite=Lax/i);
    expect(cookie).toMatch(/Max-Age=2592000/i);
  });

  it("deixa de valer ao sair, sem apagar a conta (REQ-AUT-07)", async () => {
    const person = await newVerifiedPerson();
    const cookie = cookieOf(await signIn(person));
    expect(await accountStatus(cookie)).toBe(200);

    await call("/sign-out", { body: {}, cookie });

    expect(await accountStatus(cookie)).toBe(401);
    expect(await getDb().user.count({ where: { email: person.email } })).toBe(1);
  });

  it("expira, e é renovada com o uso", async () => {
    const person = await newVerifiedPerson();
    const cookie = cookieOf(await signIn(person));
    const where = { user: { email: person.email } };
    const days = (count: number) => new Date(Date.now() + count * 86_400_000);

    await getDb().session.updateMany({ where, data: { expiresAt: days(10) } });
    const renewed = await call("/get-session", { cookie });
    expect(renewed.headers.getSetCookie().join()).toContain("session_token");
    const session = await getDb().session.findFirstOrThrow({ where });
    expect(session.expiresAt.getTime()).toBeGreaterThan(days(29).getTime());

    await getDb().session.updateMany({ where, data: { expiresAt: days(-1) } });
    expect(await accountStatus(cookie)).toBe(401);
  });

  it("não aceita login por nome de usuário nem por conta externa", async () => {
    const { username, password } = await newVerifiedPerson();

    expect((await call("/sign-in/username", { body: { username, password } })).status).toBe(404);
    expect((await call("/sign-in/social", { body: { provider: "google" } })).status).toBe(404);
    expect(getAuth().options).not.toHaveProperty("socialProviders");
  });
});

describe("recuperação de senha", () => {
  it("troca a senha e encerra as sessões abertas (CA-AUT-03)", async () => {
    const person = await newVerifiedPerson();
    const cookie = cookieOf(await signIn(person));

    expect((await reset(await requestReset(person))).status).toBe(200);

    expect((await getAccount(request("/api/conta", { cookie }))).status).toBe(401);
    expect((await signIn(person)).status).toBe(401);
    expect((await signIn(person, NEW_PASSWORD)).status).toBe(200);
  });

  it("recusa link já usado e link vencido", async () => {
    const person = await newVerifiedPerson();
    const used = await requestReset(person);
    await reset(used);
    expect((await reset(used, "outra-senha-789")).status).toBe(400);

    const expired = await requestReset(person, 1);
    const { id } = await getDb().user.findUniqueOrThrow({ where: { email: person.email } });
    await getDb().verification.updateMany({
      where: { value: id },
      data: { expiresAt: new Date(Date.now() - 1000) },
    });
    expect((await reset(expired, "outra-senha-789")).status).toBe(400);
    expect((await signIn(person, NEW_PASSWORD)).status).toBe(200);
  });

  it("não revela se o e-mail tem conta", async () => {
    const person = await newVerifiedPerson();
    const unknown = `${randomUUID()}@example.com`;
    const ask = (email: string) =>
      call("/request-password-reset", { body: { email, redirectTo: "/redefinir-senha" } });

    const [a, b] = [await ask(person.email), await ask(unknown)];

    expect([b.status, await b.json()]).toEqual([a.status, await a.json()]);
    await waitForMail(person.email, resetSubject);
    expect(await mailsTo(unknown)).toEqual([]);
  });

  it("não leva o token para outro site", async () => {
    const { email } = await newVerifiedPerson();
    const response = await call("/request-password-reset", {
      body: { email, redirectTo: "https://exemplo-malicioso.com/" },
    });
    expect(response.status).toBe(403);
  });
});

describe("origem dos pedidos", () => {
  it("recusa pedidos com sessão vindos de outro site", async () => {
    const cookie = cookieOf(await signIn(await newVerifiedPerson()));
    const headers = { origin: "https://exemplo-malicioso.com" };

    expect((await call("/sign-out", { body: {}, cookie, headers })).status).toBe(403);
    expect((await getAccount(request("/api/conta", { cookie }))).status).toBe(200);
  });
});

describe("limite de tentativas", () => {
  const attempts = async (count: number, headers: (index: number) => object) => {
    const statuses: number[] = [];
    for (let index = 0; index < count; index++) {
      const response = await call("/sign-in/email", {
        body: { email: "ninguem@example.com", password: "errada-123" },
        headers: headers(index),
      });
      statuses.push(response.status);
    }
    return statuses;
  };

  it("bloqueia após 10 logins em sequência e guarda a contagem no banco", async () => {
    expect(await attempts(11, () => ({}))).toEqual([...Array(10).fill(401), 429]);
    expect(
      await getDb().rateLimit.count({ where: { key: { contains: "/sign-in/email" } } }),
    ).not.toBe(0);
  });

  it("não é contornado por um X-Forwarded-For forjado", async () => {
    const statuses = await attempts(11, (index) => ({ "x-forwarded-for": `203.0.113.${index}` }));
    expect(statuses.at(-1)).toBe(429);
  });

  it("sem cabeçalho confiável configurado, também não é contornado", async () => {
    const global = globalThis as { auth?: unknown };
    const original = global.auth;
    vi.stubEnv("TRUSTED_IP_HEADER", "");
    delete global.auth;
    await getDb().rateLimit.deleteMany();
    try {
      const statuses = await attempts(11, (index) => ({
        "x-forwarded-for": `203.0.113.${index}`,
        "x-real-ip": `203.0.113.${index}`,
        [TEST_IP_HEADER]: `203.0.113.${index}`,
      }));
      expect(statuses.at(-1)).toBe(429);
    } finally {
      vi.unstubAllEnvs();
      global.auth = original;
      await getDb().rateLimit.deleteMany();
    }
  });
});

describe("sigilo", () => {
  it("nunca grava, devolve nem registra senhas e links (REQ-AUT-06)", async () => {
    const output: unknown[] = [];
    for (const method of ["log", "info", "warn", "error", "debug"] as const) {
      vi.spyOn(console, method).mockImplementation((...args) => void output.push(args));
    }
    const write = vi.spyOn(process.stdout, "write").mockImplementation((chunk) => {
      output.push(String(chunk));
      return true;
    });
    const bodies: string[] = [];
    let mailLink = "";
    let stored: unknown;
    let token = "";
    const person = newPerson();
    try {
      bodies.push(await (await signUp(person)).text());
      mailLink = (await waitForMail(person.email, verifySubject)).link;
      await follow(mailLink);
      bodies.push(await (await signIn(person)).text());
      bodies.push(await (await signIn(person, "senha-errada-000")).text());
      token = await requestReset(person);
      stored = [
        await getDb().verification.findMany(),
        await getDb().rateLimit.findMany({ select: { key: true } }),
        await getDb().account.findMany({ where: { user: { email: person.email } } }),
      ];
      bodies.push(await (await reset(token)).text());
    } finally {
      write.mockRestore();
      vi.restoreAllMocks();
    }

    const verifyToken = new URL(mailLink).searchParams.get("token")!;
    const seen = JSON.stringify([output, bodies, stored]);
    for (const secret of [PASSWORD, NEW_PASSWORD, "senha-errada-000", verifyToken, token]) {
      expect(seen).not.toContain(secret);
    }
    const account = await getDb().account.findFirstOrThrow({
      where: { user: { email: person.email } },
    });
    expect(account.password).toMatch(/^[0-9a-f]{32}:[0-9a-f]{128}$/);
  });
});

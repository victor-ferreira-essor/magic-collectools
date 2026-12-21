import { randomUUID } from "node:crypto";

import { test as base } from "@playwright/test";

import { TEST_IP_HEADER } from "../support/env";

/** Dá um IP a cada teste, para o limite de tentativas de um não afetar o outro. */
export const test = base.extend({
  extraHTTPHeaders: async ({}, provide) => {
    const [a, b] = randomUUID().split("-").slice(1);
    await provide({ [TEST_IP_HEADER]: `2001:db8:${a}:${b}::1` });
  },
});

export { expect } from "@playwright/test";

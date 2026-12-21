import { withUser } from "@/server/session";

export const GET = withUser(async (_request, { username, email }) =>
  Response.json({ username, email }),
);

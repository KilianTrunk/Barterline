import bcrypt from "bcrypt";
import { eq, and, gt } from "drizzle-orm";
import { db } from "$lib/db/client";
import { sessions, users } from "$lib/db/schema";

const SESSION_TTL_DAYS = 7;

export type AuthUser = {
  id: string;
  email: string;
  role: "admin" | "user";
};

function getSessionExpiry(): Date {
  const expires = new Date();
  expires.setDate(expires.getDate() + SESSION_TTL_DAYS);
  return expires;
}

export async function ensureAdminUser(): Promise<void> {
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;

  if (!email || !password) {
    throw new Error("ADMIN_EMAIL and ADMIN_PASSWORD must be set");
  }

  const existing = await db.query.users.findFirst({
    where: (u, { eq: eqWhere }) => eqWhere(u.email, email),
  });

  if (existing) return;

  const passwordHash = await bcrypt.hash(password, 12);

  await db.insert(users).values({
    email,
    passwordHash,
    role: "admin",
  });
}

export async function authenticate(
  email: string,
  password: string
): Promise<AuthUser | null> {
  const user = await db.query.users.findFirst({
    where: (u, { eq: eqWhere }) => eqWhere(u.email, email),
  });

  if (!user) return null;

  const isValid = await bcrypt.compare(password, user.passwordHash);
  if (!isValid) return null;

  return {
    id: user.id,
    email: user.email,
    // eslint-disable-next-line @typescript-eslint/no-unnecessary-type-assertion
    role: user.role as "admin" | "user",
  };
}

export async function createSession(userId: string): Promise<{
  id: string;
  expiresAt: Date;
}> {
  const expiresAt = getSessionExpiry();

  const [session] = await db
    .insert(sessions)
    .values({
      userId,
      expiresAt,
    })
    .returning();

  return {
    id: session.id,
    expiresAt,
  };
}

export async function getSessionWithUser(
  sessionId: string
): Promise<{ user: AuthUser; sessionId: string } | null> {
  const now = new Date();

  const rows = await db
    .select({
      sessionId: sessions.id,
      userId: users.id,
      email: users.email,
      role: users.role,
    })
    .from(sessions)
    .innerJoin(users, eq(sessions.userId, users.id))
    .where(and(eq(sessions.id, sessionId), gt(sessions.expiresAt, now)))
    .limit(1);

  if (rows.length === 0) return null;

  const row = rows[0];

  return {
    sessionId: row.sessionId,
    user: {
      id: row.userId,
      email: row.email,
      // eslint-disable-next-line @typescript-eslint/no-unnecessary-type-assertion
      role: row.role as "admin" | "user",
    },
  };
}

export async function deleteSession(sessionId: string): Promise<void> {
  await db.delete(sessions).where(eq(sessions.id, sessionId));
}

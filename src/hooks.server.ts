import type { Handle } from "@sveltejs/kit";
import { ensureAdminUser, getSessionWithUser } from "$lib/auth/server";

const SESSION_COOKIE_NAME = "session_id";

let adminSeeded = false;

export const handle: Handle = async ({ event, resolve }) => {
  if (!adminSeeded) {
    await ensureAdminUser();
    adminSeeded = true;
  }

  const sessionId = event.cookies.get(SESSION_COOKIE_NAME) ?? null;

  if (sessionId) {
    const result = await getSessionWithUser(sessionId);

    if (result) {
      event.locals.user = result.user;
      event.locals.sessionId = result.sessionId;
    } else {
      event.locals.user = null;
      event.locals.sessionId = null;
    }
  } else {
    event.locals.user = null;
    event.locals.sessionId = null;
  }

  return resolve(event);
};

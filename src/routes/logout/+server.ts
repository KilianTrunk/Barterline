import type { RequestHandler } from "./$types";
import { deleteSession } from "$lib/auth/server";

const SESSION_COOKIE_NAME = "session_id";

export const POST: RequestHandler = async ({ cookies }) => {
  const sessionId = cookies.get(SESSION_COOKIE_NAME);

  if (sessionId) {
    await deleteSession(sessionId);
  }

  cookies.delete(SESSION_COOKIE_NAME, {
    path: "/",
  });

  return new Response(null, {
    status: 303,
    headers: {
      location: "/login",
    },
  });
};

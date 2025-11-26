import { fail, redirect } from "@sveltejs/kit";
import type { Actions, PageServerLoad } from "./$types";
import { authenticate, createSession } from "$lib/auth/server";
import { z } from "zod";

const SESSION_COOKIE_NAME = "session_id";

const loginSchema = z.object({
  email: z.email(),
  password: z.string().min(1),
});

export const load: PageServerLoad = async ({ locals }) => {
  if (locals.user) {
    throw redirect(303, "/admin");
  }

  return {};
};

export const actions: Actions = {
  default: async ({ request, cookies }) => {
    const formData = await request.formData();

    const email = formData.get("email");
    const password = formData.get("password");

    const parsed = loginSchema.safeParse({
      email,
      password,
    });

    if (!parsed.success) {
      return fail(400, {
        error: "Invalid credentials",
        values: {
          email: typeof email === "string" ? email : "",
        },
      });
    }

    const user = await authenticate(parsed.data.email, parsed.data.password);

    if (!user) {
      return fail(400, {
        error: "Incorrect email or password",
        values: {
          email: parsed.data.email,
        },
      });
    }

    const session = await createSession(user.id);

    cookies.set(SESSION_COOKIE_NAME, session.id, {
      path: "/",
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      expires: session.expiresAt,
    });

    throw redirect(303, "/admin");
  },
};

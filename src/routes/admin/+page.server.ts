import { redirect, fail } from "@sveltejs/kit";
import type { Actions, PageServerLoad } from "./$types";
import { db } from "$lib/db/client";
import { posts } from "$lib/db/schema";
import { desc, eq } from "drizzle-orm";
import { z } from "zod";

const postSchema = z.object({
  title: z.string().min(1).max(200),
  content: z.string().min(1),
  takedownPriceUsd: z
    .string()
    .refine((value) => !Number.isNaN(Number(value)) && Number(value) > 0, {
      message: "Must be a positive number",
    }),
  telegramHandle: z.string().min(1).max(100),
});

export const load: PageServerLoad = async ({ locals }) => {
  if (!locals.user || locals.user.role !== "admin") {
    throw redirect(303, "/login");
  }

  const rows = await db
    .select({
      id: posts.id,
      title: posts.title,
      createdAt: posts.createdAt,
    })
    .from(posts)
    .orderBy(desc(posts.createdAt));

  const items = rows.map((row) => {
    const createdAt =
      row.createdAt instanceof Date
        ? row.createdAt
        : new Date(row.createdAt as string);

    const day = String(createdAt.getDate()).padStart(2, "0");
    const month = String(createdAt.getMonth() + 1).padStart(2, "0");
    const year = createdAt.getFullYear();

    return {
      id: row.id,
      title: row.title,
      createdLabel: `${day}/${month}/${year}`,
    };
  });

  return {
    posts: items,
  };
};

export const actions: Actions = {
  default: async ({ request, locals }) => {
    if (!locals.user || locals.user.role !== "admin") {
      throw redirect(303, "/login");
    }

    const formData = await request.formData();
    const intent = formData.get("intent");

    if (intent === "delete") {
      const postId = formData.get("postId");
      if (!postId || typeof postId !== "string") {
        return fail(400, { error: "Invalid post ID" });
      }

      await db.delete(posts).where(eq(posts.id, postId));
      return { success: true };
    }

    const parsed = postSchema.safeParse({
      title: formData.get("title"),
      content: formData.get("content"),
      takedownPriceUsd: formData.get("takedownPriceUsd"),
      telegramHandle: formData.get("telegramHandle"),
    });

    if (!parsed.success) {
      const firstError = Object.values(
        parsed.error.flatten().fieldErrors
      )[0]?.[0];

      return fail(400, {
        error: firstError ?? "Invalid input",
        values: {
          title: String(formData.get("title") ?? ""),
          content: String(formData.get("content") ?? ""),
          takedownPriceUsd: String(formData.get("takedownPriceUsd") ?? ""),
          telegramHandle: String(formData.get("telegramHandle") ?? ""),
        },
      });
    }

    const priceNumber = Number(parsed.data.takedownPriceUsd);
    const priceValue = priceNumber.toFixed(2);

    const [created] = await db
      .insert(posts)
      .values({
        title: parsed.data.title,
        content: parsed.data.content,
        takedownPriceUsd: priceValue,
        telegramHandle: parsed.data.telegramHandle,
      })
      .returning({
        id: posts.id,
      });

    throw redirect(303, `/upload/${created.id}`);
  },
};

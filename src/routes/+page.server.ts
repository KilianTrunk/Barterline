import type { PageServerLoad } from "./$types";
import { db } from "$lib/db/client";
import { posts } from "$lib/db/schema";
import { desc } from "drizzle-orm";

export const load: PageServerLoad = async () => {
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

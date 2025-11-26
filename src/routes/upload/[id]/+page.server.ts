import type { PageServerLoad } from "./$types";
import { db } from "$lib/db/client";
import { posts } from "$lib/db/schema";
import { eq } from "drizzle-orm";
import { error } from "@sveltejs/kit";

const FALLBACK_WALLET = "0x0000000000000000000000000000000000000000";

export const load: PageServerLoad = async ({ params }) => {
  const { id } = params;

  const rows = await db
    .select({
      id: posts.id,
      title: posts.title,
      content: posts.content,
      createdAt: posts.createdAt,
      takedownPriceUsd: posts.takedownPriceUsd,
      telegramHandle: posts.telegramHandle,
    })
    .from(posts)
    .where(eq(posts.id, id))
    .limit(1);

  if (rows.length === 0) {
    throw error(404, "Post not found");
  }

  const row = rows[0];

  const createdAt =
    row.createdAt instanceof Date
      ? row.createdAt
      : new Date(row.createdAt as string);

  const day = String(createdAt.getDate()).padStart(2, "0");
  const month = String(createdAt.getMonth() + 1).padStart(2, "0");
  const year = createdAt.getFullYear();

  const priceRaw = row.takedownPriceUsd as string | number;
  const priceNumber =
    typeof priceRaw === "number"
      ? priceRaw
      : Number.parseFloat(priceRaw ?? "0");
  const priceValue = Number.isNaN(priceNumber)
    ? "0.00"
    : priceNumber.toFixed(2);

  const walletAddress = process.env.WALLET_ADDRESS ?? FALLBACK_WALLET;

  return {
    post: {
      id: row.id,
      title: row.title,
      content: row.content,
      createdLabel: `${day}/${month}/${year}`,
      priceLabel: priceValue,
      telegramHandle: row.telegramHandle,
    },
    walletAddress,
  };
};

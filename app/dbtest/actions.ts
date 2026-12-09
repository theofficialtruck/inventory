"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/db";
import { collections } from "@/db/schema";

export async function addTestCollection(formData: FormData) {
    if (process.env.NODE_ENV === "production") return;

    const name = String(formData.get("name") || "").trim();
    if (!name) return;

    await db.insert(collections).values({ userId: "test-user", name: name });

    revalidatePath("/dbtest");
}
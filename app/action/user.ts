"use server" // Tani waxay sheegaysaa in koodkan uu kaliya ka ordayo Server-ka

import { db } from "@/config/db";
import { Users } from "@/config/schema";
import { eq } from "drizzle-orm";

export async function checkUser(email: string) {
  const result = await db.select().from(Users).where(eq(Users.email, email));
  return result;
}
"use server";

import { z } from "zod";
import { prisma } from "@/lib/db";

const CreateCommentSchema = z.object({
  fullName: z.string().trim().min(2).max(60),
  message: z.string().trim().min(2).max(500),
});

export async function createComment(formData: FormData) {
  const parsed = CreateCommentSchema.safeParse({
    fullName: formData.get("fullName"),
    message: formData.get("message"),
  });
  if (!parsed.success) throw new Error("Invalid message");

  await prisma.comment.create({
    data: {
      fullName: parsed.data.fullName,
      message: parsed.data.message,
    },
  });
}


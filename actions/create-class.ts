"use server";

import { prisma } from "@/lib/db";
import { revalidatePath } from "next/cache";

export const CreateClass = async (formData: FormData) => {
  const className = (formData.get("ClassName") as string) || null;
  const teacherName = (formData.get("TeacherName") as string) || null;
  if (!className || !teacherName) {
    throw new Error("Failed");
  }
  await prisma.class.create({
    data: { name: className, teacherName: teacherName },
  });
  revalidatePath("/");
};

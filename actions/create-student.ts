"use server";

import { prisma } from "@/lib/db";
import { revalidatePath } from "next/cache";

export const CreateStudent = async (formData: FormData) => {
  const studentName = formData.get("StudentsName") as string;
  const studentCode = formData.get("StudentsCode") as string;
  const classId = formData.get("class") as string;
  await prisma.classStudents.create({
    data: {
      studentName,
      studentCode,
      classId,
    },
  });
  revalidatePath("/");
};

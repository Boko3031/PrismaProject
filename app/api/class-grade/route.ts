import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";

export const POST = async (req: Request, res: Response) => {
  const body = await req.json();
  const { teacherName, name } = body;
  const response = await prisma.class.create({
    data: { teacherName, name },
  });
  return NextResponse.json(response);
};


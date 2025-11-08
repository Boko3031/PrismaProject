import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";

export const POST = async (req: Request, res: Response) => {
  const body = await req.json();
  const { username, email, post } = body;
  const createdUser = await prisma.user.create({
    data: {
      username,
      email,
      post,
    },
  });
  return NextResponse.json(createdUser);
};

export const GET = async (req: Request, res: Response) => {
  const users = await prisma.user.findMany({});
  return NextResponse.json(users);
};

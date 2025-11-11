import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";

export const POST = async (req: Request, res: Response) => {
  const body = await req.json();
  const inputValue = body.todo;
  const createdUser = await prisma.user.create({
    data: {
      todo: inputValue,
    },
  });
  return NextResponse.json(createdUser);
};

export const GET = async (req: Request, res: Response) => {
  const users = await prisma.user.findMany({});
  return NextResponse.json(users);
};

export const DELETE = async (req: Request, res: Response) => {
  const body = await req.json();
  const id = body.id;
  const todoDelete = await prisma.user.delete({ where: { id: id } });
  return NextResponse.json(todoDelete);
};

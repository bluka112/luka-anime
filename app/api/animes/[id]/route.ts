import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export const DELETE = async (
  req: NextRequest,
  { params }: { params: Promise<{ id: number }> },
) => {
  const { id } = await params;
  const find = prisma.anime.findUnique({ where: { id: Number(id) } });
  if (find == null) {
    return NextResponse.json({ message: "not found" });
  }
  await prisma.anime.delete({ where: { id: Number(id) } });
  return NextResponse.json(find);
};

export const PATCH = async (
  req: NextRequest,
  { params }: { params: Promise<{ id: number }> },
) => {
  const { id } = await params;
  const body = await req.json();
  const find = await prisma.anime.findUnique({ where: { id: Number(id) } });
  if (find == null) {
    return NextResponse.json({ message: "not found" });
  }
  const result = await prisma.anime.update({
    where: { id: Number(id) },
    data: { ...body, image: body.img, genre: { connect: { id: body.genre } } },
    include: { genre: true },
  });
  return NextResponse.json(result);
};

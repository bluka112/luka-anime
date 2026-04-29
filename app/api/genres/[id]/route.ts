import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export const DELETE = async (
  req: NextRequest,
  { params }: { params: Promise<{ id: number }> },
) => {
  const { id } = await params;
  const find = prisma.genre.findUnique({ where: { id: Number(id) } });
  if (find == null) {
    return NextResponse.json({ message: "not found" });
  }
  await prisma.genre.delete({ where: { id: Number(id) } });
  return NextResponse.json(find);
};

export const PATCH = async (
  req: NextRequest,
  { params }: { params: Promise<{ id: number }> },
) => {
  const { id } = await params;
  const body = await req.json();
  // const find = await pool.query("select * from animes where id = $1", [id]);
  const find = await prisma.genre.findUnique({ where: { id: Number(id) } });
  if (find == null) {
    return NextResponse.json({ message: "not found" });
  }
  // await pool.query(
  //   "UPDATE animes set title = $1, episodes = $2, genre = $3, img = $4  where id = $5",
  //   [body.title, body.episodes, body.genre, body.img, id],
  // );
  const result = await prisma.genre.update({
    where: { id: Number(id) },
    data: body,
  });
  return NextResponse.json(result);
};

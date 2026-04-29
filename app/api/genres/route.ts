import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export const GET = async () => {
  const result = await prisma.genre.findMany();
  return NextResponse.json(result);
};
export const POST = async (req: NextRequest) => {
  const body = await req.json();
  // const result = await pool.query(
  //   `insert into animes (title, episodes, genre, img) values ($1, $2, $3, $4) returning *`,
  //   [body.title, body.episodes, body.genre, body.img],
  // );
  const result = await prisma.genre.create({ data: body });
  return NextResponse.json(result);
};

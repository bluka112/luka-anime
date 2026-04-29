import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export const GET = async () => {
  const result = await prisma.anime.findMany({ include: { genre: true } });
  return NextResponse.json(result);
};
export const POST = async (req: NextRequest) => {
  const body = await req.json();
  const result = await prisma.anime.create({
    data: {
      title: body.title,
      episodes: body.episodes,
      image: body.image,
      genre: { connect: { id: Number(body.genre) } },
    },
    include: { genre: true },
  });
  return NextResponse.json(result);
};

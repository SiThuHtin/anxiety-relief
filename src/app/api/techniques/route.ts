import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Technique from "@/models/Technique";

export async function GET(request: Request) {
  await dbConnect();

  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");

  const filter = category ? { category } : {};
  const techniques = await Technique.find(filter).sort({ category: 1, title: 1 });

  return NextResponse.json(techniques);
}

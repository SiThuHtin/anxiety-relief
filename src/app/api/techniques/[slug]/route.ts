import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Technique from "@/models/Technique";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  await dbConnect();

  const { slug } = await params;
  const technique = await Technique.findOne({ slug });

  if (!technique) {
    return NextResponse.json({ error: "Technique not found" }, { status: 404 });
  }

  return NextResponse.json(technique);
}

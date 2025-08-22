import { NextResponse } from "next/server";
import {prisma} from "@/lib/prisma"; 

// GET /api/content
export async function GET() {
  try {
    const contents = await prisma.content.findMany({
      include: { author: true },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(contents);
  } catch (error) {
    console.error("[CONTENT_GET]", error);
    return NextResponse.json(
      { error: "Failed to fetch content" },
      { status: 500 }
    );
  }
}

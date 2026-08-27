import { memwal } from "@/lib/memwal";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { query } = await req.json();

    const result = await memwal.recall({
      query,
      topK: 5,
      maxDistance: 0.7,
    });

    return NextResponse.json({
      success: true,
      memories: result.results,
    });
  } catch (error) {
    console.error("Memory recall error:", error);

    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
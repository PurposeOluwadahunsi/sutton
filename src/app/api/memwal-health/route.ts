import { memwal } from "@/lib/memwal";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const health = await memwal.health();

    return NextResponse.json({
      success: true,
      health,
    });
  } catch (error) {
    console.error("MemWal health error:", error);

    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
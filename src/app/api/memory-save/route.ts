import { saveLedgerMemory } from "@/lib/memory";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { memory } = await req.json();

    const result = await saveLedgerMemory(memory);

    return NextResponse.json({
      success: true,
      jobId: result?.job_id ?? null,
    });
  } catch (error) {
    console.error("Memory save error:", error);

    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "Memory save failed",
      },
      { status: 200 }
    );
  }
}
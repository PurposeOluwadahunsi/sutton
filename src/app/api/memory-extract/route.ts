import { memwal } from "@/lib/memwal";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    await memwal.rememberAndWait(
      "Customer Chika owes ₦45,000 for 3 bags of rice.",
      undefined,
      {
        timeoutMs: 30_000,
      }
    );

    const result = await memwal.recall({
      query: "Who owes money and how much?",
      topK: 5,
      maxDistance: 0.7,
    });

    return NextResponse.json({
      success: true,
      memories: result.results,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
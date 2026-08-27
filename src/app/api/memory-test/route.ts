import { memwal } from "@/lib/memwal";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const job = await memwal.remember(
      "Customer Chika owes ₦45,000 for 3 bags. Payment is expected next Friday."
    );

    await memwal.waitForRememberJob(job.job_id);

    const result = await memwal.recall({
      query: "Who owes money and how much?",
      limit: 5,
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
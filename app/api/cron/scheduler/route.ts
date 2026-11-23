import { NextRequest, NextResponse } from "next/server";
import { runScheduler } from "@/lib/email/scheduler";
import { guardCron } from "@/lib/cron/guard";

// Vercel Cron configuration
export const runtime = "nodejs";
export const maxDuration = 60; // 60 seconds max for cron

export async function GET(req: NextRequest) {
  const denial = guardCron(req);
  if (denial) return denial;

  console.log("[Scheduler] Starting cron run...");

  try {
    const result = await runScheduler();

    console.log(`[Scheduler] Completed: ${result.processed} processed, ${result.sent} sent, ${result.failed} failed`);

    if (result.errors.length > 0) {
      console.error("[Scheduler] Errors:", result.errors);
    }

    return NextResponse.json({
      success: true,
      ...result,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    console.error("[Scheduler] Fatal error:", message);

    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}

// Also allow POST for manual triggers
export async function POST(req: NextRequest) {
  return GET(req);
}

import { NextRequest, NextResponse } from "next/server";
import { runAutomationScheduler } from "@/lib/email/automation-scheduler";
import { guardCron } from "@/lib/cron/guard";

/**
 * Cron endpoint for automation scheduler
 * Disabled by default; a separate, authorized execution plan is required.
 */
export async function GET(req: NextRequest) {
  const denial = guardCron(req);
  if (denial) return denial;

  try {
    const result = await runAutomationScheduler();

    return NextResponse.json({
      ok: true,
      ...result,
      timestamp: new Date().toISOString()
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Scheduler failed";
    return NextResponse.json(
      { error: message },
      { status: 500 }
    );
  }
}

// Also support POST for manual triggering
export async function POST(req: NextRequest) {
  return GET(req);
}

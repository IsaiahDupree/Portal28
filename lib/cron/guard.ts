import { timingSafeEqual } from "node:crypto";

/** No scheduler runs unless it is explicitly enabled and authenticated. */
export function guardCron(request: Request): Response | null {
  if (process.env.PORTAL28_CRON_ENABLED !== "1") {
    return Response.json({ error: "Scheduled processing disabled" }, { status: 503 });
  }

  const secret = process.env.CRON_SECRET;
  if (!secret || secret.length < 32) {
    return Response.json({ error: "Scheduled processing not configured" }, { status: 503 });
  }

  const supplied = Buffer.from(request.headers.get("authorization") ?? "");
  const expected = Buffer.from(`Bearer ${secret}`);
  if (supplied.length !== expected.length || !timingSafeEqual(supplied, expected)) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }
  return null;
}

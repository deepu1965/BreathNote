import { NextResponse } from "next/server";
import { checkReminders } from "@/lib/reminders";
import { mailConfigured } from "@/lib/mail";

// Called by a scheduler (Vercel Cron or an external pinger such as cron-job.org)
// instead of the in-process timer, which can't run on serverless hosting.
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!mailConfigured()) {
    return NextResponse.json({ error: "GMAIL_USER / GMAIL_APP_PASSWORD not set" }, { status: 500 });
  }
  await checkReminders();
  return NextResponse.json({ ok: true });
}

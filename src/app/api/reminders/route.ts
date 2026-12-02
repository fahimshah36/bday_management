import { NextRequest, NextResponse } from "next/server";
import { sendTomorrowReminders } from "@/lib/reminders";

function isAuthorized(request: NextRequest) {
  const secret = process.env.CRON_SECRET;
  if (!secret) return false;

  const header = request.headers.get("x-cron-secret");
  const auth = request.headers.get("authorization");
  return header === secret || auth === `Bearer ${secret}`;
}

async function handle(request: NextRequest) {
  if (!process.env.CRON_SECRET) {
    return NextResponse.json(
      { success: false, error: "CRON_SECRET is not configured" },
      { status: 500 }
    );
  }

  if (!isAuthorized(request)) {
    return NextResponse.json(
      { success: false, error: "Unauthorized" },
      { status: 401 }
    );
  }

  try {
    const result = await sendTomorrowReminders();
    return NextResponse.json({ success: true, data: result });
  } catch (error) {
    console.error("POST /api/reminders error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to send birthday reminders" },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  return handle(request);
}

export async function POST(request: NextRequest) {
  return handle(request);
}

import { NextRequest, NextResponse } from "next/server";
import db from "@/lib/db";
import EmailCampaign from "@/models/EmailCampaign";
import { adminAuth } from "@/lib/admin-guard";

export async function GET(req: NextRequest) {
  try {
    const guard = await adminAuth(req);
    if (guard instanceof Response) return guard;

    await db.connect();

    const emails = await EmailCampaign.find().sort({ createdAt: -1 });

    return NextResponse.json(emails);
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const guard = await adminAuth(req);
    if (guard instanceof Response) return guard;

    await db.connect();

    const body = await req.json();
    const { subject, message, recipients } = body;

    if (!subject || !message) {
      return NextResponse.json(
        { error: "Subject and message are required" },
        { status: 400 },
      );
    }

    const email = await EmailCampaign.create({
      subject,
      message,
      recipients,
    });

    return NextResponse.json({
      message: "Email campaign created (mock sent)",
      email,
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

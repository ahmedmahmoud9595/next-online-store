import { NextRequest, NextResponse } from "next/server";
import db from "@/lib/db";
import Notification from "@/models/Notification";
import { adminAuth } from "@/lib/admin-guard";

export async function POST(req: NextRequest) {
  try {
    const guard = await adminAuth(req);
    if (guard instanceof Response) return guard;

    await db.connect();

    const body = await req.json();
    const { title, message, type } = body;

    if (!title || !message) {
      return NextResponse.json(
        { error: "Title and message required" },
        { status: 400 },
      );
    }

    const notification = await Notification.create({
      title,
      message,
      type,
    });

    return NextResponse.json(notification);
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

import { NextResponse } from "next/server";
import db from "@/lib/db";
import Notification from "@/models/Notification";

const fallbackNotifications = [
  {
    _id: "1",
    title: "Welcome 👋",
    message: "Thanks for visiting our store",
    type: "info",
    createdAt: new Date(),
  },
  {
    _id: "2",
    title: "Big Sale 🔥",
    message: "50% off selected products!",
    type: "promo",
    createdAt: new Date(),
  },
];

export async function GET() {
  try {
    await db.connect();

    const notifications = await Notification.find()
      .sort({ createdAt: -1 })
      .limit(10)
      .lean();

    // ✅ if DB empty → fallback automatically
    if (!notifications || notifications.length === 0) {
      return NextResponse.json(fallbackNotifications);
    }

    return NextResponse.json(notifications);
  } catch (err: any) {
    return NextResponse.json(fallbackNotifications);
  }
}

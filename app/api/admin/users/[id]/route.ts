import { NextRequest, NextResponse } from "next/server";
import User from "@/models/User";
import { adminAuth } from "@/lib/admin-guard";
import db from "@/lib/db";

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const user = await adminAuth(req);
    if (user instanceof NextResponse) return user;

    await db.connect();

    const { id } = await params;

    const user = await User.findByIdAndUpdate(
      id,
      {
        isActive: false,
        deletedAt: new Date(),
      },
      { new: true },
    );

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    return NextResponse.json({
      message: "User soft-deleted successfully",
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

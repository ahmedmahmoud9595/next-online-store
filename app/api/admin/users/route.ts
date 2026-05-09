import { NextRequest, NextResponse } from "next/server";
import db from "@/lib/db";
import User from "@/models/User";
import { adminAuth } from "@/lib/admin-guard";
import { adminUserUpdateValidation } from "@/validators/user.admin.validator";

export async function GET(req: NextRequest) {
  try {
    const user = await adminAuth(req);
    if (user instanceof NextResponse) return user;

    await db.connect();

    // Connection handled by singleton
    const users = await User.find({}).sort({ createdAt: -1 });
    // Serialize MongoDB documents to plain objects (ObjectId -> string)
    const serializedUsers = users.map((user) => ({
      _id: user._id.toString(),
      name: user.name,
      email: user.email,
      role: user.role,
      isActive: user.isActive,
      createdAt: user.createdAt,
    }));
    return NextResponse.json(serializedUsers);
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const guard = await adminAuth(req);
    if (guard) return guard;

    await db.connect();

    // Connection handled by singleton
    const body = await req.json();

    const { error } = adminUserUpdateValidation.validate(body);
    if (error) {
      return NextResponse.json(
        { error: error.details[0].message },
        { status: 400 },
      );
    }

    const { userId, role, isActive } = body;

    const updateData: any = {};

    if (role !== undefined) {
      updateData.role = role;
    }

    if (isActive !== undefined) {
      updateData.isActive = isActive;
    }

    const user = await User.findByIdAndUpdate(userId, updateData, {
      new: true,
    });

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    // Serialize MongoDB document to plain object (ObjectId -> string)
    return NextResponse.json({
      _id: user._id.toString(),
      name: user.name,
      email: user.email,
      role: user.role,
      isActive: user.isActive,
      createdAt: user.createdAt,
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

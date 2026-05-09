import { NextRequest, NextResponse } from "next/server";

import db from "@/lib/db";
import User from "@/models/User";

import { userValidation } from "@/validators/user.validator";

import { comparePassword, generateToken } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    await db.connect();

    const body = await req.json();

    const { error } = userValidation.login.validate(body);

    if (error) {
      return NextResponse.json(
        { error: error.details[0].message },
        { status: 400 },
      );
    }

    const identifier = body.identifier.toLowerCase();

    const user = await User.findOne({
      $or: [{ email: identifier }, { phone: identifier }],
    });

    // User not found
    if (!user) {
      return NextResponse.json(
        { error: "Invalid credentials" },
        { status: 401 },
      );
    }

    // Restricted account
    if (!user.isActive) {
      return NextResponse.json(
        { error: "Account has been restricted" },
        { status: 403 },
      );
    }

    // Wrong password
    const isPasswordCorrect = await comparePassword(
      body.password,
      user.password,
    );

    if (!isPasswordCorrect) {
      return NextResponse.json(
        { error: "Invalid credentials" },
        { status: 401 },
      );
    }

    const token = generateToken(user._id.toString(), user.role);

    const response = NextResponse.json(
      {
        message: "Login successful",

        user: {
          name: user.name,
          email: user.email,
          role: user.role,
        },
      },
      { status: 200 },
    );

    response.cookies.set("auth-token", token, {
      httpOnly: true,
      sameSite: "lax",
      secure: false,
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });

    return response;
  } catch (err: any) {
    console.error(err);

    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

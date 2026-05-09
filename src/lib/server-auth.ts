import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { verifyToken } from "@/lib/auth";

export async function requireAdmin() {
  const cookieStore = await cookies(); // ✅ FIX HERE

  const token = cookieStore.get("auth-token")?.value;

  if (!token) {
    redirect("/login");
  }

  const decoded = verifyToken(token);

  if (!decoded || decoded.role !== "admin") {
    redirect("/");
  }

  return decoded;
}

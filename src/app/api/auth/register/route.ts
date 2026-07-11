import { NextResponse } from "next/server";
import { createUser } from "@/data/users";

export async function POST(request: Request) {
  const { email, password, name } = await request.json();

  if (!email || !password) {
    return NextResponse.json(
      { error: "Email va parol majburiy" },
      { status: 400 }
    );
  }

  if (password.length < 6) {
    return NextResponse.json(
      { error: "Parol kamida 6 belgidan iborat bo'lishi kerak" },
      { status: 400 }
    );
  }

  const user = createUser(email, password, name || email.split("@")[0]);

  if (!user) {
    return NextResponse.json(
      { error: "Bu email allaqachon ro'yxatdan o'tgan" },
      { status: 400 }
    );
  }

  return NextResponse.json({ success: true });
}

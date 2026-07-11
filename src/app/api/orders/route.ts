import { NextResponse } from "next/server";
import { createOrder } from "@/data/orders";
import { Order } from "@/types/order";

export async function POST(request: Request) {
  const body = await request.json();
  const { items, shipping, total } = body;

  if (!items || items.length === 0) {
    return NextResponse.json(
      { error: "Savat bo'sh" },
      { status: 400 }
    );
  }

  if (!shipping?.fullName || !shipping?.address || !shipping?.email) {
    return NextResponse.json(
      { error: "Yetkazib berish ma'lumotlari to'liq emas" },
      { status: 400 }
    );
  }

  const order: Order = {
    id: `PM-${Date.now().toString(36).toUpperCase()}`,
    items,
    shipping,
    total,
    status: "confirmed",
    createdAt: new Date().toISOString(),
  };

  createOrder(order);

  return NextResponse.json({ order });
}

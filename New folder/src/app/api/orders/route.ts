import { NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db"

// Valid coupon codes (in-memory; could be DB-backed)
const COUPONS: Record<string, { type: "percent" | "flat"; value: number; minOrder?: number }> = {
  LAZIZ10: { type: "percent", value: 10 },
  SWEET20: { type: "percent", value: 20, minOrder: 500 },
  FLAT50: { type: "flat", value: 50, minOrder: 300 },
  FESTIVE15: { type: "percent", value: 15 },
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const {
      customerName, phone, email, address,
      paymentMethod, items, subtotal, couponCode, delivery,
    } = body

    if (!customerName || !phone || !address || !items?.length) {
      return NextResponse.json(
        { success: false, error: "Missing required fields" },
        { status: 400 }
      )
    }

    // Validate coupon if provided
    let finalDiscount = 0
    if (couponCode) {
      const coupon = COUPONS[couponCode.toUpperCase()]
      if (!coupon) {
        return NextResponse.json({ success: false, error: "Invalid coupon code" }, { status: 400 })
      }
      if (coupon.minOrder && subtotal < coupon.minOrder) {
        return NextResponse.json(
          { success: false, error: `Coupon requires minimum order of Rs.${coupon.minOrder}` },
          { status: 400 }
        )
      }
      finalDiscount =
        coupon.type === "percent"
          ? (subtotal * coupon.value) / 100
          : coupon.value
    }

    const deliveryFee = Number(delivery) || 0
    const order = await db.order.create({
      data: {
        customerName,
        phone,
        email: email || "",
        address,
        paymentMethod: paymentMethod || "COD",
        items: JSON.stringify(items),
        subtotal: Number(subtotal),
        discount: finalDiscount,
        total: Number(subtotal) - finalDiscount + deliveryFee,
        couponCode: couponCode || null,
        status: "Confirmed",
      },
    })

    return NextResponse.json({ success: true, order })
  } catch (e) {
    console.error(e)
    return NextResponse.json({ success: false, error: "Failed to place order" }, { status: 500 })
  }
}

// Coupon validation endpoint
export async function PUT(req: NextRequest) {
  try {
    const { couponCode, subtotal } = await req.json()
    const coupon = COUPONS[(couponCode || "").toUpperCase()]
    if (!coupon) {
      return NextResponse.json({ success: false, error: "Invalid coupon code" }, { status: 400 })
    }
    if (coupon.minOrder && subtotal < coupon.minOrder) {
      return NextResponse.json(
        { success: false, error: `Minimum order Rs.${coupon.minOrder} required for this coupon` },
        { status: 400 }
      )
    }
    const discount =
      coupon.type === "percent" ? (subtotal * coupon.value) / 100 : coupon.value
    return NextResponse.json({ success: true, discount, description: `${coupon.value}${coupon.type === "percent" ? "% off" : " off"}` })
  } catch (e) {
    console.error(e)
    return NextResponse.json({ success: false, error: "Failed to validate coupon" }, { status: 500 })
  }
}

import { NextResponse } from "next/server"
import { db } from "@/lib/db"

export async function GET() {
  try {
    const testimonials = await db.testimonial.findMany({
      orderBy: { createdAt: "desc" },
    })
    return NextResponse.json({ success: true, testimonials })
  } catch (e) {
    console.error(e)
    return NextResponse.json({ success: false, error: "Failed to load testimonials" }, { status: 500 })
  }
}

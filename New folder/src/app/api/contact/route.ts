import { NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db"

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { name, email, phone, message } = body

    if (!name || !email || !message) {
      return NextResponse.json(
        { success: false, error: "Please fill all required fields" },
        { status: 400 }
      )
    }

    await db.contactMessage.create({
      data: { name, email, phone: phone || "", message },
    })

    return NextResponse.json({ success: true })
  } catch (e) {
    console.error(e)
    return NextResponse.json({ success: false, error: "Failed to send message" }, { status: 500 })
  }
}

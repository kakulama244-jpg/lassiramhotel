import { NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db"

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const {
      name, phone, email, eventDate, eventTime, guests,
      cakeType, theme, dj, photography, catering, instructions,
    } = body

    if (!name || !phone || !eventDate || !eventTime || !guests || !cakeType || !theme) {
      return NextResponse.json(
        { success: false, error: "Please fill all required fields" },
        { status: 400 }
      )
    }

    const booking = await db.birthdayBooking.create({
      data: {
        name,
        phone,
        email: email || "",
        eventDate,
        eventTime,
        guests: Number(guests),
        cakeType,
        theme,
        dj: !!dj,
        photography: !!photography,
        catering: !!catering,
        instructions: instructions || null,
        status: "Pending",
      },
    })

    return NextResponse.json({ success: true, booking })
  } catch (e) {
    console.error(e)
    return NextResponse.json({ success: false, error: "Failed to create booking" }, { status: 500 })
  }
}

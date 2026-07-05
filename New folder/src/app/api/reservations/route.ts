import { NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db"

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { name, phone, date, time, people, notes } = body

    if (!name || !phone || !date || !time || !people) {
      return NextResponse.json(
        { success: false, error: "Please fill all required fields" },
        { status: 400 }
      )
    }

    const reservation = await db.reservation.create({
      data: {
        name,
        phone,
        date,
        time,
        people: Number(people),
        notes: notes || null,
        status: "Confirmed",
      },
    })

    return NextResponse.json({ success: true, reservation })
  } catch (e) {
    console.error(e)
    return NextResponse.json({ success: false, error: "Failed to create reservation" }, { status: 500 })
  }
}

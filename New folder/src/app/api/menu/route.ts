import { NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db"

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const category = searchParams.get("category")
    const search = searchParams.get("search")

    const where: Record<string, unknown> = {}
    if (category && category !== "all") where.category = category
    if (search && search.trim()) {
      where.name = { contains: search }
    }

    const items = await db.menuItem.findMany({
      where,
      orderBy: { createdAt: "asc" },
    })
    return NextResponse.json({ success: true, items })
  } catch (e) {
    console.error(e)
    return NextResponse.json({ success: false, error: "Failed to load menu" }, { status: 500 })
  }
}

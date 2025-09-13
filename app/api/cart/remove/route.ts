import { type NextRequest, NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

export async function DELETE(request: NextRequest) {
  try {
    const { item_id } = await request.json()

    if (!item_id) {
      return NextResponse.json({ error: "Item ID required" }, { status: 400 })
    }

    const supabase = await createClient()

    const { error } = await supabase.from("cart_items").delete().eq("id", item_id)

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Cart remove API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

import { type NextRequest, NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const supabase = await createClient()

    const { data: product, error } = await supabase
      .from("products")
      .select("*")
      .eq("id", id)
      .single()

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    if (!product) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 })
    }

    return NextResponse.json({ product })
  } catch (error) {
    console.error("Admin product get API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const { name, description, price, category, stock_quantity, image_url, featured } = await request.json()

    if (!name || !price || !category || stock_quantity === undefined) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const supabase = await createClient()

    const { data: product, error } = await supabase
      .from("products")
      .update({
        name,
        description,
        price,
        category,
        stock_quantity,
        image_url,
        featured: featured || false,
      })
      .eq("id", id)
      .select()
      .single()

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json({ product })
  } catch (error) {
    console.error("Admin product update API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    console.log("Deleting product with id:", id)
    const supabase = await createClient()

    // First delete related order_items
    const { error: orderItemsError } = await supabase.from("order_items").delete().eq("product_id", id)
    if (orderItemsError) {
      console.error("Supabase order_items delete error:", orderItemsError)
      return NextResponse.json({ error: orderItemsError.message }, { status: 500 })
    }

    // Now delete the product
    const { data, error } = await supabase.from("products").delete().eq("id", id).select()
    if (error) {
      console.error("Supabase delete error:", error)
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    console.log("Deleted product:", data)
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Admin product delete API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

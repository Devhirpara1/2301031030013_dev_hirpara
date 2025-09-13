import { type NextRequest, NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

export async function POST(request: NextRequest) {
  try {
    const {
      session_id,
      customer_name,
      customer_email,
      customer_phone,
      shipping_address,
      total_amount,
      payment_id,
      payment_status = "pending",
    } = await request.json()

    if (!session_id || !customer_name || !customer_email || !shipping_address || !total_amount) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const supabase = await createClient()

    // Get cart items
    const { data: cartItems, error: cartError } = await supabase
      .from("cart_items")
      .select(`
        *,
        product:products(*)
      `)
      .eq("session_id", session_id)

    if (cartError || !cartItems || cartItems.length === 0) {
      return NextResponse.json({ error: "No items in cart" }, { status: 400 })
    }

    // Create order
    const { data: order, error: orderError } = await supabase
      .from("orders")
      .insert({
        customer_name,
        customer_email,
        customer_phone,
        shipping_address,
        total_amount,
        payment_status,
        payment_id: payment_id || null,
        status: "pending",
      })
      .select()
      .single()

    if (orderError) {
      return NextResponse.json({ error: orderError.message }, { status: 500 })
    }

    // Create order items
    const orderItems = cartItems.map((item) => ({
      order_id: order.id,
      product_id: item.product_id,
      quantity: item.quantity,
      price: item.product?.price || 0,
    }))

    const { error: orderItemsError } = await supabase.from("order_items").insert(orderItems)

    if (orderItemsError) {
      return NextResponse.json({ error: orderItemsError.message }, { status: 500 })
    }

    // Clear cart
    const { error: clearCartError } = await supabase.from("cart_items").delete().eq("session_id", session_id)

    if (clearCartError) {
      console.error("Error clearing cart:", clearCartError)
    }

    return NextResponse.json({ success: true, order_id: order.id })
  } catch (error) {
    console.error("Orders API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

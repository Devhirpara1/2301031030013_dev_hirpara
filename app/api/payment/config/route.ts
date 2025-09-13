import { NextResponse } from "next/server"

export async function GET() {
  try {
    // Return only the public Razorpay key ID (this is safe to expose to client)
    return NextResponse.json({
      keyId: process.env.RAZORPAY_KEY_ID || "",
    })
  } catch (error) {
    console.error("Payment config API error:", error)
    return NextResponse.json({ error: "Failed to get payment configuration" }, { status: 500 })
  }
}

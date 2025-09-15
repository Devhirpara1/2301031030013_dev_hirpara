import { NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

export async function POST(req: Request) {
  const { email, password } = await req.json()
  if (!email || !password) {
    return NextResponse.json({ error: "Email and password required." }, { status: 400 })
  }
  const supabase = await createClient()
  // Find user by email and password
  const { data: user } = await supabase.from("user").select("*").eq("email", email).eq("password", password).single()
  if (!user) {
    return NextResponse.json({ error: "Invalid credentials." }, { status: 401 })
  }
  return NextResponse.json({ user })
}

import { NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

export async function POST(req: Request) {
  const { username, email, password } = await req.json()
  if (!username || !email || !password) {
    return NextResponse.json({ error: "All fields are required." }, { status: 400 })
  }
  const supabase = await createClient()
  // Check if user already exists
  const { data: existingUser } = await supabase.from("user").select("id").eq("email", email).single()
  if (existingUser) {
    return NextResponse.json({ error: "Email already registered." }, { status: 409 })
  }
  // Insert new user
  const { data, error } = await supabase.from("user").insert({ username, email, password }).select().single()
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
  return NextResponse.json({ user: data })
}

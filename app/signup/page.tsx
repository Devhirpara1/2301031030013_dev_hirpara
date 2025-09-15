"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Shield } from "lucide-react"

export default function ClientSignUpPage() {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
  })
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleInputChange = (e: any) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const handleSubmit = async (e: any) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")
    // Store credentials directly in localStorage
    if (!form.username || !form.email || !form.password) {
      setError("Please fill all fields.")
      setIsLoading(false)
      return
    }
    localStorage.setItem("client_username", form.username)
    localStorage.setItem("client_email", form.email)
    localStorage.setItem("client_password", form.password)
    localStorage.setItem("client_authenticated", "true")
    localStorage.setItem("client_login_time", Date.now().toString())
    router.push("/login")
    setIsLoading(false)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/30 to-secondary/30 relative px-4">
      <img src="/modern-office-collaboration.png" alt="Background" className="absolute inset-0 w-full h-full object-cover opacity-30 pointer-events-none" />
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
      <Card className="w-full max-w-md z-10 shadow-2xl bg-white/80 backdrop-blur-lg border border-primary/20">
        <CardHeader className="text-center space-y-4">
          <div className="w-14 h-14 bg-primary/20 rounded-xl flex items-center justify-center mx-auto shadow-lg">
            <Shield className="h-7 w-7 text-primary" />
          </div>
          <CardTitle className="text-3xl font-bold tracking-tight">Sign Up</CardTitle>
          <p className="text-muted-foreground">Create your account to start shopping</p>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="username">Username</Label>
              <Input
                id="username"
                name="username"
                type="text"
                value={form.username}
                onChange={handleInputChange}
                required
                autoFocus
                className="bg-white/70 border-primary/30 focus:border-primary"
                placeholder="Enter your username"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleInputChange}
                required
                className="bg-white/70 border-primary/30 focus:border-primary"
                placeholder="Enter your email"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                name="password"
                type="password"
                value={form.password}
                onChange={handleInputChange}
                required
                className="bg-white/70 border-primary/30 focus:border-primary"
                placeholder="Enter your password"
              />
            </div>
            {error && <p className="text-sm text-destructive text-center font-medium">{error}</p>}
            <Button type="submit" className="w-full font-semibold text-lg py-2" disabled={isLoading}>
              {isLoading ? "Signing up..." : "Sign Up"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}


 "use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { ShoppingCart, Menu, X, LogOut } from "lucide-react"
import React, { useRef, useState } from "react"
import { cn } from "@/lib/utils"

const navigation = [
  { name: "Home", href: "/" },
  { name: "Products", href: "/products" },
  { name: "Company", href: "/company" },
  { name: "Contact", href: "/contact" },
]

export function Navigation() {
  const dropdownRef = useRef<HTMLDivElement>(null)
  const [showDropdown, setShowDropdown] = useState(false)

  // Hide dropdown when clicking outside
  React.useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowDropdown(false)
      }
    }
    if (showDropdown) {
      document.addEventListener("mousedown", handleClickOutside)
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [showDropdown])
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [clientUsername, setClientUsername] = useState("")
  const [isClientLoggedIn, setIsClientLoggedIn] = useState(false)

  // Check localStorage for login status on mount
  React.useEffect(() => {
    if (typeof window !== "undefined") {
      const loggedIn = localStorage.getItem("client_authenticated") === "true"
      setIsClientLoggedIn(loggedIn)
      setClientUsername(localStorage.getItem("client_username") || "")
    }
  }, [])
  // ...existing code...

  return (
    <header className="bg-background border-b border-border sticky top-0 z-50">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="text-2xl font-bold text-primary">
              ManiShore
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center">
            <div className="ml-10 flex items-baseline space-x-4">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "px-3 py-2 rounded-md text-sm font-medium transition-colors",
                    pathname === item.href
                      ? "bg-primary text-primary-foreground"
                      : "text-foreground hover:bg-muted hover:text-foreground",
                  )}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Cart, Login/User, and Mobile Menu Button */}
          <div className="flex items-center space-x-4">
            <Button variant="outline" size="sm" asChild>
              <Link href="/cart">
                <ShoppingCart className="h-4 w-4" />
                <span className="sr-only">Shopping cart</span>
              </Link>
            </Button>
            {isClientLoggedIn ? (
              <div className="relative" ref={dropdownRef}>
                <button
                  className="px-3 py-2 rounded-md text-sm font-semibold text-primary bg-muted focus:outline-none"
                  onClick={() => setShowDropdown((v) => !v)}
                >
                  {clientUsername}
                </button>
                {showDropdown && (
                  <div className="absolute right-0 mt-2 w-32 bg-white border border-border rounded shadow-lg z-50">
                    <button
                      className="flex items-center w-full px-4 py-2 text-sm text-destructive hover:bg-muted/50 transition"
                      onClick={() => {
                        localStorage.removeItem("client_authenticated")
                        localStorage.removeItem("client_username")
                        localStorage.removeItem("client_email")
                        localStorage.removeItem("client_password")
                        localStorage.removeItem("client_login_time")
                        setShowDropdown(false)
                        window.location.reload()
                      }}
                    >
                      <LogOut className="mr-2 h-4 w-4" /> Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Button
                variant="ghost"
                size="sm"
                className="border border-primary/40 text-primary font-semibold hover:bg-primary/10 transition"
                asChild
              >
                <Link href="/login">Login</Link>
              </Button>
            )}
            <div className="md:hidden">
              <Button variant="ghost" size="sm" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 border-t border-border">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "block px-3 py-2 rounded-md text-base font-medium transition-colors",
                    pathname === item.href
                      ? "bg-primary text-primary-foreground"
                      : "text-foreground hover:bg-muted hover:text-foreground",
                  )}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              {isClientLoggedIn ? (
                <span className="block w-full px-3 py-2 rounded-md text-base font-semibold text-primary bg-muted mt-2">{clientUsername}</span>
              ) : (
                <Button
                  variant="ghost"
                  size="sm"
                  className="w-full border border-primary/40 text-primary font-semibold hover:bg-primary/10 transition mt-2"
                  asChild
                >
                  <Link href="/login" onClick={() => setMobileMenuOpen(false)}>Login</Link>
                </Button>
              )}
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}

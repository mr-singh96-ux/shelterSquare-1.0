"use client"

import Link from "next/link"
import { usePathname, useRouter } from 'next/navigation'
import { ThemeToggle } from "@/components/theme-toggle"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useAuth } from "@/contexts/auth-context"
import { Home } from 'lucide-react'

export function Navbar() {
  const pathname = usePathname()
  const router = useRouter()
  const { user, logout, isAuthenticated } = useAuth()

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/properties", label: "Properties" },
    { href: "/about", label: "About Us" },
    { href: "/contact", label: "Contact" },
  ]

  const getInitials = (name) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2)
  }

  const handleLogout = () => {
    logout()
    router.push("/")
  }

  return (
    <nav className="sticky top-0 z-50 flex justify-between items-center px-[5%] py-6 bg-background border-b border-border">
      <Link href="/" className="flex items-center gap-3 group">
        <div className="relative">
          <div className="w-10 h-10 bg-gradient-to-br from-primary via-primary/80 to-accent rounded-lg flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-105">
            <Home className="w-5 h-5 text-primary-foreground" strokeWidth={2.5} />
          </div>
          <div className="absolute -top-1 -right-1 w-3 h-3 bg-accent rounded-full border-2 border-background"></div>
        </div>
        <div className="flex flex-col">
          <span className="text-xl font-bold text-foreground group-hover:text-primary transition-colors leading-none">
            Shelter Square
          </span>
          <span className="text-[10px] text-muted-foreground uppercase tracking-wider">Premium Properties</span>
        </div>
      </Link>
      <ul className="hidden md:flex list-none gap-12 items-center">
        {navItems.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className={`text-foreground font-medium hover:text-primary transition-colors ${
                pathname === item.href ? "text-primary" : ""
              }`}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
      <div className="flex items-center gap-4">
        {!isAuthenticated ? (
          <>
            <Link href="/login">
              <Button variant="outline" className="hidden md:inline-flex bg-transparent">
                Login
              </Button>
            </Link>
            <Link href="/signup">
              <Button className="hidden md:inline-flex">Sign Up</Button>
            </Link>
          </>
        ) : (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="flex items-center gap-3 hover:opacity-80 transition">
                <Avatar className="h-10 w-10 bg-primary/20 border-2 border-primary">
                  <AvatarFallback className="bg-primary text-primary-foreground font-bold">
                    {getInitials(user.name)}
                  </AvatarFallback>
                </Avatar>
                <span className="hidden md:block font-medium text-foreground">{user.name}</span>
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-sm text-muted-foreground">{user.email}</DropdownMenuItem>
              <DropdownMenuSeparator />
              {(user.role === "admin" || user.role === "vendor") && (
                <>
                  <DropdownMenuItem asChild>
                    <Link href={user.role === "admin" ? "/admin" : "/vendor"} className="cursor-pointer">
                      Dashboard
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                </>
              )}
              <DropdownMenuItem onClick={handleLogout} className="text-destructive cursor-pointer">
                Logout
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
        <ThemeToggle />
      </div>
    </nav>
  )
}

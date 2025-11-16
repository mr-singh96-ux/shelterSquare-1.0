"use client"

import React from "react"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useRouter } from 'next/navigation'
import { useAuth } from "@/contexts/auth-context"

export default function LoginPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({ email: "", password: "" })
  const { login } = useAuth()

  const handleSubmit = (e) => {
    e.preventDefault()
    const email = formData.email
    const password = formData.password

    login(email, password)

    if (email === "admin@sheltersquare.com" && password === "admin123") {
      router.push("/admin")
    } else if (email === "vendor@sheltersquare.com" && password === "vendor123") {
      router.push("/vendor")
    } else {
      router.push("/")
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
      <Navbar />

      <section className="px-[5%] py-20 max-w-md mx-auto">
        <div className="bg-card p-6 rounded-xl border border-border">
          <h1 className="text-3xl font-bold text-foreground mb-6 text-center">Welcome Back</h1>
          <p className="text-muted-foreground text-center mb-8">Login to your Shelter Square account</p>

          {/* <div className="bg-accent/20 border border-accent rounded-lg p-4 mb-6 text-sm">
            <p className="font-semibold text-foreground mb-2">Demo Credentials:</p>
            <p className="text-muted-foreground">Admin: admin@sheltersquare.com / admin123</p>
            <p className="text-muted-foreground">Vendor: vendor@sheltersquare.com / vendor123</p>
            <p className="text-muted-foreground">Customer: any email/password</p>
          </div> */}

          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Email</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="your@email.com"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Password</label>
              <input
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="Enter your password"
                required
              />
            </div>
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-sm text-muted-foreground">
                <input type="checkbox" className="rounded" />
                Remember me
              </label>
              <a href="#" className="text-sm text-primary hover:underline">
                Forgot password?
              </a>
            </div>
            <Button type="submit" size="lg" className="w-full">
              Login
            </Button>
          </form>

          <p className="text-center text-muted-foreground mt-6">
            Don't have an account?{" "}
            <Link href="/signup" className="text-primary hover:underline font-semibold">
              Sign Up
            </Link>
          </p>
        </div>
      </section>
    </div>
  )
}

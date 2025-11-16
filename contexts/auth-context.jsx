"use client"

import { createContext, useContext, useState, useEffect } from "react"

const ADMIN_CREDENTIALS = {
  email: "admin@sheltersquare.com",
  password: "admin123",
  name: "Admin User",
  role: "admin",
}

const VENDOR_CREDENTIALS = {
  email: "vendor@sheltersquare.com",
  password: "vendor123",
  name: "Sarah Johnson",
  role: "vendor",
}

const AuthContext = createContext(undefined)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)

  // Load user from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem("shelter-square-user")
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
  }, [])

  const login = (email, password, name) => {
    let userData

    if (email === ADMIN_CREDENTIALS.email && password === ADMIN_CREDENTIALS.password) {
      userData = {
        name: ADMIN_CREDENTIALS.name,
        email: ADMIN_CREDENTIALS.email,
        role: ADMIN_CREDENTIALS.role,
      }
    } else if (email === VENDOR_CREDENTIALS.email && password === VENDOR_CREDENTIALS.password) {
      userData = {
        name: VENDOR_CREDENTIALS.name,
        email: VENDOR_CREDENTIALS.email,
        role: VENDOR_CREDENTIALS.role,
      }
    } else {
      // Any other credentials are treated as customer
      userData = {
        name: name || email.split("@")[0],
        email,
        role: "customer",
      }
    }

    setUser(userData)
    localStorage.setItem("shelter-square-user", JSON.stringify(userData))
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("shelter-square-user")
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>{children}</AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}

"use client"

import { Moon, Sun } from 'lucide-react'
import { useEffect, useState } from "react"

export function ThemeToggle() {
  const [theme, setTheme] = useState("light")
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const savedTheme = localStorage.getItem("theme")
    const isDark = document.documentElement.classList.contains("dark")
    const initialTheme = savedTheme || (isDark ? "dark" : "light")
    setTheme(initialTheme)

    const handleThemeChange = () => {
      const currentTheme = localStorage.getItem("theme")
      if (currentTheme) {
        setTheme(currentTheme)
      }
    }

    window.addEventListener("themechange", handleThemeChange)
    return () => window.removeEventListener("themechange", handleThemeChange)
  }, [])

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light"
    setTheme(newTheme)
    localStorage.setItem("theme", newTheme)

    if (newTheme === "dark") {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }

    window.dispatchEvent(new Event("themechange"))
  }

  if (!mounted) {
    return (
      <button
        className="p-2.5 rounded-lg bg-background border border-border hover:bg-muted transition duration-300"
        aria-label="Toggle theme"
        disabled
      >
        <Sun size={20} className="text-muted-foreground" />
      </button>
    )
  }

  return (
    <button
      onClick={toggleTheme}
      className="p-2.5 rounded-lg bg-background border border-border hover:bg-muted transition-all duration-300 group hover:scale-110"
      aria-label="Toggle theme"
    >
      {theme === "light" ? (
        <Moon size={20} className="text-foreground group-hover:text-primary transition-colors" />
      ) : (
        <Sun size={20} className="text-primary group-hover:text-accent transition-colors" />
      )}
    </button>
  )
}

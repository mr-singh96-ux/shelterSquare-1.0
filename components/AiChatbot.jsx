"use client"

import { useState, useRef, useEffect } from "react"

export function AiChatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: "bot",
      text: "Hi! I'm your Shelter Square AI Assistant. How can I help you find your perfect home today?",
      timestamp: new Date(),
    },
  ])
  const [inputValue, setInputValue] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = async (e) => {
    e.preventDefault()

    if (!inputValue.trim()) return

    const userMessage = {
      id: messages.length + 1,
      type: "user",
      text: inputValue,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputValue("")
    setIsLoading(true)

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message: inputValue }),
      })

      const data = await response.json()

      const botMessage = {
        id: messages.length + 2,
        type: "bot",
        text: data.response,
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, botMessage])
    } catch (error) {
      console.error("Chat error:", error)
      const errorMessage = {
        id: messages.length + 2,
        type: "bot",
        text: "Sorry, I had trouble processing that. Please try again.",
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <>
      {/* Floating Chat Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-40 w-14 h-14 
          bg-gradient-to-r from-[#D4A574] to-[#A87A4E] 
          text-white rounded-full shadow-lg hover:shadow-xl 
          hover:shadow-[#D4A574]/50 transition duration-300 
          flex items-center justify-center hover:scale-110 animate-bounce-gentle"
      >
        <span className="text-2xl">💬</span>
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div
          className="fixed bottom-24 right-4 z-[100] w-[95%] sm:w-40 md:w-96 lg:w-[380px] 
          bg-white rounded-2xl shadow-2xl border border-[#D4A574] 
          overflow-hidden animate-slide-up"
        >
          <div className="bg-gradient-to-r from-[#D4A574] to-[#A87A4E] text-white p-4 flex items-center justify-between">
            <div>
              <h3 className="font-heading font-bold text-lg">Shelter Square AI</h3>
              <p className="text-sm text-white/80">Always here to help</p>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-white hover:bg-white/20 rounded-lg p-1 transition">
              ✕
            </button>
          </div>

          {/* Messages */}
          <div className="h-96 overflow-y-auto bg-gradient-to-b from-white to-[#F3E6DA] p-4 space-y-4">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.type === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-xs px-4 py-3 rounded-2xl font-body text-sm ${
                    msg.type === "user"
                      ? "bg-[#D4A574] text-white rounded-br-none"
                      : "bg-[#EFDBCA] text-slate-900 rounded-bl-none"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-[#EFDBCA] text-slate-900 px-4 py-3 rounded-2xl rounded-bl-none">
                  <div className="flex gap-2">
                    <div className="w-2 h-2 bg-[#D4A574] rounded-full animate-bounce"></div>
                    <div
                      className="w-2 h-2 bg-[#D4A574] rounded-full animate-bounce"
                      style={{ animationDelay: "0.2s" }}
                    ></div>
                    <div
                      className="w-2 h-2 bg-[#D4A574] rounded-full animate-bounce"
                      style={{ animationDelay: "0.4s" }}
                    ></div>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form onSubmit={handleSendMessage} className="border-t border-[#D4A574] p-4 bg-white">
            <div className="flex gap-3">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask me anything..."
                className="flex-1 px-4 py-2 bg-[#F3E6DA] border border-[#D4A574] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4A574] font-body text-sm text-black placeholder:text-gray-600"
              />
              <button
                type="submit"
                disabled={isLoading}
                className="px-4 py-2 bg-gradient-to-r from-[#D4A574] to-[#A87A4E] 
                text-white rounded-lg hover:shadow-lg transition disabled:opacity-50 
                font-heading font-semibold text-sm"
              >
                Send
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  )
}

"use client"

import type React from "react"
import { useState, useRef, useEffect } from "react"

interface Message {
  id: string
  text: string
  isUser: boolean
  timestamp: Date
  options?: string[]
}

interface ProductDetails {
  name: string
  colors: string[]
  sizes: string[]
  material: string
  upf: string
  care: string[]
}

interface ChatWidgetProps {
  productDetails?: ProductDetails
}

const ChatWidget: React.FC<ChatWidgetProps> = ({ productDetails }) => {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [inputValue, setInputValue] = useState("")
  const [showProductDetails, setShowProductDetails] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [isTyping, setIsTyping] = useState(false)

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    checkMobile()
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus()
    }
  }, [isOpen])

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      // Show typing indicator immediately
      setIsTyping(true)

      // After 2 seconds, hide typing and show welcome message
      const timer = setTimeout(() => {
        setIsTyping(false)
        setMessages([
          {
            id: "1",
            text: "Hi, I'm Ahi! How can I help you today?",
            isUser: false,
            timestamp: new Date(),
            options: ["Size & Fit", "Colors & Stock", "New Gear", "Echo Fabric"],
          },
        ])
      }, 2000)

      return () => clearTimeout(timer)
    }
  }, [isOpen, messages.length])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  const handleSendMessage = async (text: string) => {
    if (!text.trim() || isLoading) return

    setIsLoading(true)

    const userMessage: Message = {
      id: Date.now().toString(),
      text: text.trim(),
      isUser: true,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputValue("")

    const typingMessage: Message = {
      id: "typing",
      text: "Ahi is thinking...",
      isUser: false,
      timestamp: new Date(),
    }
    setMessages((prev) => [...prev, typingMessage])

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: text.trim(),
          productDetails,
          conversationHistory: messages.slice(-5),
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to get AI response")
      }

      const data = await response.json()

      setMessages((prev) => {
        const withoutTyping = prev.filter((msg) => msg.id !== "typing")
        return [
          ...withoutTyping,
          {
            id: (Date.now() + 1).toString(),
            text: data.message,
            isUser: false,
            timestamp: new Date(),
            options: data.suggestedActions,
          },
        ]
      })
    } catch (error) {
      console.error("Error getting AI response:", error)
      setMessages((prev) => {
        const withoutTyping = prev.filter((msg) => msg.id !== "typing")
        return [
          ...withoutTyping,
          {
            id: (Date.now() + 1).toString(),
            text: "I'm having trouble connecting right now. Try asking about our sizing, Echo fabric technology, or browse our latest gear!",
            isUser: false,
            timestamp: new Date(),
            options: ["Size & Fit", "Echo Fabric", "New Gear"],
          },
        ]
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleOptionClick = (option: string) => {
    handleSendMessage(option)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage(inputValue)
    }
  }

  const toggleWidget = () => {
    setIsOpen(!isOpen)
  }

  const handleEscape = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      setIsOpen(false)
    }
  }

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    })
  }

  return (
    <div className="fixed bottom-6 right-6 z-[9999]">
      {!isOpen && (
        <button
          onClick={toggleWidget}
          className="group relative w-12 h-12 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-cyan-300 focus:ring-offset-2 hover:scale-105"
          aria-label="Open chat with Ahi"
        >
          <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-cyan-300/50 to-blue-400/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm"></div>
          <div className="relative z-10 flex items-center justify-center w-full h-full">
            <svg width="18" height="24" viewBox="0 0 14.35 20.21" fill="none" className="text-white">
              <path
                className="fill-current"
                d="M14.31.06c-.06-.06-.17-.07-.24-.05-.04.02-.17.1-.24.17-.58.54-1.21,1.04-1.86,1.49-.58.41-1.18.78-1.8,1.12-.5.28-1.01.54-1.53.77-.35.16-.7.31-1.06.45-.03,0-.4.26-.4.28,0-.02-.37-.27-.4-.28-.36-.14-.71-.29-1.06-.45-.52-.24-1.03-.5-1.53-.77-.62-.34-1.22-.72-1.8-1.12C1.73,1.23,1.11.73.53.19.45.12.33.03.28.01.21-.01.1,0,.04.06c-.08.09-.02.29,0,.35.47.93,3.26,4.94,7.12,6.81,3.86-1.87,6.65-5.88,7.12-6.81.03-.06.09-.26,0-.35Z"
              />
              <path
                className="fill-current"
                d="M8.68,6.77l-1.5.96-1.44-.96c-1.67,8.69-2.3,10.56-2.44,10.9-.02.04-.01.1.02.13,1.21,1.66,3.86,2.41,3.86,2.41,0,0,2.65-.75,3.86-2.41.03-.04.03-.09.02-.13-.14-.34-.7-2.21-2.37-10.9Z"
              />
              <path className="fill-current" d="M2.38,14.91l.45,2.2s.03.02.04,0l.93-3.02-1.42.82Z" />
              <polygon className="fill-current" points="9.66 9.8 9.93 8.28 9.17 7.5 9.66 9.8" />
              <polygon className="fill-current" points="10.74 11.42 9.77 10.64 10.4 13.28 10.74 11.42" />
              <path className="fill-current" d="M11.52,17.11s.04.02.04,0l.45-2.2-1.42-.82.93,3.02Z" />
              <polygon className="fill-current" points="3.98 13.28 4.61 10.64 3.64 11.42 3.98 13.28" />
              <polygon className="fill-current" points="5.23 7.5 4.48 8.28 4.74 9.8 5.23 7.5" />
            </svg>
          </div>
          <div className="absolute -top-1 -right-1 w-3 h-3 bg-yellow-400 rounded-full flex items-center justify-center border border-white">
            <div className="w-1.5 h-1.5 bg-yellow-600 rounded-full animate-pulse"></div>
          </div>
        </button>
      )}

      {isOpen && (
        <div
          className={`bg-white rounded-lg shadow-2xl border border-gray-200 ${
            isMobile
              ? "fixed inset-0 w-full h-full rounded-none z-[10000]"
              : "absolute bottom-0 right-0 w-[380px] h-[520px] max-h-[calc(100vh-80px)]"
          }`}
          style={
            !isMobile
              ? {
                  transform: "translateY(-60px)",
                  maxWidth: "calc(100vw - 32px)",
                  maxHeight: "calc(100vh - 80px)",
                }
              : {}
          }
          onKeyDown={handleEscape}
          role="dialog"
          aria-labelledby="chat-title"
          aria-describedby="chat-description"
        >
          <div className="flex items-center justify-between p-4 bg-black text-white">
            <div className="flex items-center space-x-4">
              <button
                onClick={toggleWidget}
                className="p-1 hover:bg-gray-800 rounded transition-colors focus:outline-none focus:ring-2 focus:ring-gray-400"
                aria-label="Go back"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-white">
                  <path
                    d="M19 12H5M12 19l-7-7 7-7"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              <h2 id="chat-title" className="font-medium text-white text-lg">
                Tunaskin Aquatic Apparel
              </h2>
            </div>
            <button
              onClick={toggleWidget}
              className="p-1 hover:bg-gray-800 rounded transition-colors focus:outline-none focus:ring-2 focus:ring-gray-400"
              aria-label="Close chat"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-white">
                <path
                  d="M18 6L6 18M6 6l12 12"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>

          <div className="flex-1 overflow-y-auto bg-gray-50" style={{ height: "calc(100% - 100px)" }}>
            <div className="text-center py-4">
              <span className="text-gray-500 text-sm">Today</span>
            </div>

            <div className="px-4 pb-4 space-y-4">
              {isTyping && (
                <div className="flex justify-start">
                  <div className="max-w-[80%]">
                    <div className="px-4 py-3 rounded-2xl bg-gray-200 text-gray-900 rounded-bl-md">
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"></div>
                        <div
                          className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"
                          style={{ animationDelay: "0.1s" }}
                        ></div>
                        <div
                          className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"
                          style={{ animationDelay: "0.2s" }}
                        ></div>
                      </div>
                    </div>
                    <div className="text-xs text-gray-500 mt-1 text-left">Ahi is typing...</div>
                  </div>
                </div>
              )}

              {messages.map((message, index) => (
                <div key={message.id} className={`flex ${message.isUser ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[80%] ${message.isUser ? "order-2" : "order-1"}`}>
                    {!message.isUser && <div className="flex items-center space-x-2 mb-1"></div>}

                    <div
                      className={`px-4 py-3 rounded-2xl ${
                        message.isUser ? "bg-black text-white rounded-br-md" : "bg-gray-200 text-gray-900 rounded-bl-md"
                      } ${message.id === "typing" ? "typing-indicator" : ""}`}
                      dangerouslySetInnerHTML={{
                        __html: message.text.replace(/^Ahi:\s*/, ""),
                      }}
                    />

                    <div className={`text-xs text-gray-500 mt-1 ${message.isUser ? "text-right" : "text-left"}`}>
                      {message.isUser ? formatTime(message.timestamp) : `Ahi • ${formatTime(message.timestamp)}`}
                    </div>

                    {message.options && !message.isUser && message.id !== "typing" && (
                      <div className="flex flex-wrap gap-2 mt-3">
                        {message.options.map((option) => (
                          <button
                            key={option}
                            onClick={() => handleOptionClick(option)}
                            disabled={isLoading}
                            className="px-3 py-2 text-sm bg-white border border-gray-300 rounded-full hover:bg-gray-50 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-400 disabled:opacity-50"
                          >
                            {option}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>
          </div>

          <div className="p-4 bg-white border-t border-gray-200">
            <div className="flex space-x-2">
              <input
                ref={inputRef}
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask me anything about Tunaskin gear..."
                className="flex-1 px-4 py-3 text-sm border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                aria-label="Type your message"
              />
              <button
                onClick={() => handleSendMessage(inputValue)}
                disabled={!inputValue.trim() || isLoading}
                className="px-4 py-3 bg-gray-200 text-gray-600 rounded-full hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors focus:outline-none focus:ring-2 focus:ring-blue-400"
                aria-label="Send message"
              >
                {isLoading ? (
                  <div className="w-4 h-4 border-2 border-gray-600 border-t-transparent rounded-full animate-spin" />
                ) : (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default ChatWidget

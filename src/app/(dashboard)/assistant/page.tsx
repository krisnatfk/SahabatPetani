"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { toast } from "@/hooks/use-toast"
import { MessageSquare, Send, Loader2, Bot, User, Sparkles } from "lucide-react"

type Message = {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: string
}

type ChatSession = {
  id: string
  messages: Message[]
  createdAt: string
}

export default function TaniBotPage() {
  const [currentSession, setCurrentSession] = useState<ChatSession>({
    id: crypto.randomUUID(),
    messages: [],
    createdAt: new Date().toISOString(),
  })
  const [inputMessage, setInputMessage] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const saved = localStorage.getItem("tanibotSession")
    if (saved) {
      setCurrentSession(JSON.parse(saved))
    }
  }, [])

  useEffect(() => {
    scrollToBottom()
  }, [currentSession.messages])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  const saveSession = (session: ChatSession) => {
    setCurrentSession(session)
    localStorage.setItem("tanibotSession", JSON.stringify(session))
  }

  const sendMessage = async (content: string) => {
    if (!content.trim() || isLoading) return

    const userMessage: Message = {
      id: crypto.randomUUID(),
      role: "user",
      content: content.trim(),
      timestamp: new Date().toISOString(),
    }

    const updatedSession = {
      ...currentSession,
      messages: [...currentSession.messages, userMessage],
    }
    saveSession(updatedSession)
    setInputMessage("")
    setIsLoading(true)

    try {
      const response = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: content,
          history: currentSession.messages.slice(-6),
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "Gagal mengirim pesan")
      }

      const assistantMessage: Message = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: data.response,
        timestamp: new Date().toISOString(),
      }

      const finalSession = {
        ...updatedSession,
        messages: [...updatedSession.messages, assistantMessage],
      }
      saveSession(finalSession)
    } catch (error) {
      console.error("Chat error:", error)
      toast({
        title: "Gagal Mengirim Pesan",
        description: error instanceof Error ? error.message : "Terjadi kesalahan",
        variant: "destructive",
      })

      const errorMessage: Message = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: "Maaf, saya mengalami masalah saat memproses pesan Anda. Silakan coba lagi.",
        timestamp: new Date().toISOString(),
      }

      const finalSession = {
        ...updatedSession,
        messages: [...updatedSession.messages, errorMessage],
      }
      saveSession(finalSession)
    } finally {
      setIsLoading(false)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    sendMessage(inputMessage)
  }

  const handleQuickQuestion = (question: string) => {
    sendMessage(question)
  }

  const clearChat = () => {
    const newSession: ChatSession = {
      id: crypto.randomUUID(),
      messages: [],
      createdAt: new Date().toISOString(),
    }
    saveSession(newSession)
    toast({ title: "Percakapan dihapus" })
  }

  const quickQuestions = [
    "Tanaman apa yang cocok ditanam bulan ini?",
    "Mengapa daun tanaman saya menguning?",
    "Kapan waktu terbaik melakukan pemupukan?",
    "Bagaimana cara menghitung keuntungan panen?",
    "Apa yang harus dilakukan saat hujan terus-menerus?",
  ]

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col space-y-4">
      <div>
        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="h-6 w-6 text-green-600" />
          <span className="text-sm font-medium text-green-600">AI Assistant</span>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">TaniBot</h1>
            <p className="mt-2 text-gray-600">
              Asisten AI SahabatPetani - Tanya jawab seputar pertanian
            </p>
          </div>
          {currentSession.messages.length > 0 && (
            <Button variant="outline" onClick={clearChat}>
              Hapus Chat
            </Button>
          )}
        </div>
      </div>

      <Card className="flex-1 flex flex-col overflow-hidden">
        <CardHeader className="border-b">
          <CardTitle className="flex items-center gap-2">
            <Bot className="h-5 w-5 text-green-600" />
            Percakapan dengan TaniBot
          </CardTitle>
          <CardDescription>
            Tanyakan apa saja tentang pertanian, tanaman, hama, penyakit, atau manajemen usaha tani
          </CardDescription>
        </CardHeader>

        <CardContent className="flex-1 overflow-y-auto p-6 space-y-4">
          {currentSession.messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full space-y-6">
              <div className="text-center space-y-2">
                <Bot className="h-16 w-16 text-green-600 mx-auto" />
                <h3 className="text-lg font-semibold text-gray-900">
                  Halo! Saya TaniBot 👋
                </h3>
                <p className="text-gray-600">
                  Saya siap membantu Anda dengan pertanyaan seputar pertanian.
                  Mulai dengan memilih pertanyaan di bawah atau ketik sendiri!
                </p>
              </div>

              <div className="w-full max-w-2xl space-y-2">
                <p className="text-sm font-medium text-gray-700">Pertanyaan Cepat:</p>
                <div className="grid gap-2">
                  {quickQuestions.map((question, index) => (
                    <button
                      key={index}
                      onClick={() => handleQuickQuestion(question)}
                      disabled={isLoading}
                      className="text-left p-3 rounded-lg border border-gray-200 hover:border-green-500 hover:bg-green-50 transition-colors text-sm text-gray-700 hover:text-gray-900"
                    >
                      {question}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <>
              {currentSession.messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex gap-3 ${message.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  {message.role === "assistant" && (
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                      <Bot className="h-5 w-5 text-green-600" />
                    </div>
                  )}

                  <div
                    className={`max-w-[80%] rounded-lg p-4 ${
                      message.role === "user"
                        ? "bg-green-600 text-white"
                        : "bg-gray-100 text-gray-900"
                    }`}
                  >
                    <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                    <p
                      className={`text-xs mt-2 ${
                        message.role === "user" ? "text-green-100" : "text-gray-500"
                      }`}
                    >
                      {new Date(message.timestamp).toLocaleTimeString("id-ID", {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </p>
                  </div>

                  {message.role === "user" && (
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                      <User className="h-5 w-5 text-blue-600" />
                    </div>
                  )}
                </div>
              ))}

              {isLoading && (
                <div className="flex gap-3 justify-start">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                    <Bot className="h-5 w-5 text-green-600" />
                  </div>
                  <div className="bg-gray-100 rounded-lg p-4">
                    <Loader2 className="h-5 w-5 animate-spin text-gray-600" />
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </>
          )}
        </CardContent>

        <div className="border-t p-4">
          <form onSubmit={handleSubmit} className="flex gap-2">
            <Input
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder="Ketik pertanyaan Anda di sini..."
              disabled={isLoading}
              className="flex-1"
            />
            <Button type="submit" disabled={!inputMessage.trim() || isLoading}>
              {isLoading ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <Send className="h-5 w-5" />
              )}
            </Button>
          </form>
        </div>
      </Card>
    </div>
  )
}

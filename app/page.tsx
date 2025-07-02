"use client"

import type React from "react"

import { useChat } from "ai/react"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Heart, MessageCircle, AlertTriangle, Phone, Clock, Stethoscope, Activity, Brain, Shield } from "lucide-react"

interface QuickAction {
  id: string
  label: string
  prompt: string
  icon: React.ReactNode
  category: string
}

const quickActions: QuickAction[] = [
  {
    id: "symptoms",
    label: "Symptom Checker",
    prompt: "I have some symptoms I'd like to discuss. Can you help me understand what they might mean?",
    icon: <Stethoscope className="w-4 h-4" />,
    category: "assessment",
  },
  {
    id: "medication",
    label: "Medication Info",
    prompt: "I have questions about a medication, its side effects, or interactions.",
    icon: <Shield className="w-4 h-4" />,
    category: "medication",
  },
  {
    id: "wellness",
    label: "Wellness Tips",
    prompt: "Can you provide some general wellness and health maintenance tips?",
    icon: <Heart className="w-4 h-4" />,
    category: "wellness",
  },
  {
    id: "mental-health",
    label: "Mental Health",
    prompt: "I'd like to discuss mental health and emotional wellbeing.",
    icon: <Brain className="w-4 h-4" />,
    category: "mental",
  },
  {
    id: "emergency",
    label: "Emergency Info",
    prompt: "What should I do in a medical emergency? What are the warning signs?",
    icon: <AlertTriangle className="w-4 h-4" />,
    category: "emergency",
  },
  {
    id: "lifestyle",
    label: "Lifestyle Health",
    prompt: "I want advice on diet, exercise, sleep, or other lifestyle factors for better health.",
    icon: <Activity className="w-4 h-4" />,
    category: "lifestyle",
  },
]

export default function MedicalChatbot() {
  const { messages, input, handleInputChange, handleSubmit, isLoading, error } = useChat()
  const [activeTab, setActiveTab] = useState("chat")
  const [conversationCount, setConversationCount] = useState(0)

  useEffect(() => {
    setConversationCount(messages.filter((m) => m.role === "user").length)
  }, [messages])

  const handleQuickAction = (action: QuickAction) => {
    const syntheticEvent = {
      preventDefault: () => {},
      target: { value: action.prompt },
    } as any

    handleInputChange(syntheticEvent)
    setTimeout(() => {
      const form = document.querySelector("form")
      if (form) {
        const submitEvent = new Event("submit", { bubbles: true, cancelable: true })
        form.dispatchEvent(submitEvent)
      }
    }, 100)
  }

  const formatMessageTime = (timestamp: Date) => {
    return new Intl.DateTimeFormat("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    }).format(timestamp)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50">
      <div className="container mx-auto px-4 py-6 max-w-6xl">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-blue-600 rounded-lg">
              <Stethoscope className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">MedAssist AI</h1>
              <p className="text-gray-600">Your AI-powered medical assistant</p>
            </div>
          </div>

        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="chat" className="flex items-center gap-2">
              <MessageCircle className="w-4 h-4" />
              Chat
            </TabsTrigger>
            <TabsTrigger value="quick-actions" className="flex items-center gap-2">
              <Activity className="w-4 h-4" />
              Quick Actions
            </TabsTrigger>
            <TabsTrigger value="emergency" className="flex items-center gap-2">
              <Phone className="w-4 h-4" />
              Emergency
            </TabsTrigger>
          </TabsList>

          <TabsContent value="chat" className="mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              {/* Chat Interface */}
              <div className="lg:col-span-3">
                <Card className="h-[600px] flex flex-col">
                  <CardHeader className="border-b">
                    <div className="flex items-center justify-between">
                      <CardTitle className="flex items-center gap-2">
                        <MessageCircle className="w-5 h-5" />
                        Medical Consultation
                      </CardTitle>
                      <Badge variant="secondary" className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {conversationCount} messages
                      </Badge>
                    </div>
                  </CardHeader>

                  <CardContent className="flex-1 p-0">
                    <ScrollArea className="h-full p-4">
                      {messages.length === 0 ? (
                        <div className="text-center py-12">
                          <Stethoscope className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                          <h3 className="text-lg font-semibold text-gray-600 mb-2">Welcome to MedAssist AI</h3>
                          <p className="text-gray-500 mb-4">
                            Start a conversation about your health concerns or questions.
                          </p>
                          <p className="text-sm text-gray-400">
                            Try asking about symptoms, medications, or general health advice.
                          </p>
                        </div>
                      ) : (
                        <div className="space-y-4">
                          {messages.map((message) => (
                            <div
                              key={message.id}
                              className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                            >
                              <div
                                className={`max-w-[80%] rounded-lg px-4 py-3 ${
                                  message.role === "user"
                                    ? "bg-blue-600 text-white"
                                    : "bg-gray-100 text-gray-900 border"
                                }`}
                              >
                                <div className="flex items-start gap-2">
                                  {message.role === "assistant" && (
                                    <Stethoscope className="w-4 h-4 mt-1 text-blue-600 flex-shrink-0" />
                                  )}
                                  <div className="flex-1">
                                    <p className="whitespace-pre-wrap">{message.content}</p>
                                    <p
                                      className={`text-xs mt-2 ${
                                        message.role === "user" ? "text-blue-200" : "text-gray-500"
                                      }`}
                                    >
                                      {formatMessageTime(message.createdAt || new Date())}
                                    </p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          ))}
                          {isLoading && (
                            <div className="flex justify-start">
                              <div className="bg-gray-100 rounded-lg px-4 py-3 border">
                                <div className="flex items-center gap-2">
                                  <Stethoscope className="w-4 h-4 text-blue-600" />
                                  <div className="flex space-x-1">
                                    <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce"></div>
                                    <div
                                      className="w-2 h-2 bg-blue-600 rounded-full animate-bounce"
                                      style={{ animationDelay: "0.1s" }}
                                    ></div>
                                    <div
                                      className="w-2 h-2 bg-blue-600 rounded-full animate-bounce"
                                      style={{ animationDelay: "0.2s" }}
                                    ></div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </ScrollArea>
                  </CardContent>

                  <div className="border-t p-4">
                    {error && (
                      <Alert className="mb-4 border-red-200 bg-red-50">
                        <AlertTriangle className="h-4 w-4 text-red-600" />
                        <AlertDescription className="text-red-800">
                          Sorry, there was an error processing your message. Please try again.
                        </AlertDescription>
                      </Alert>
                    )}

                    <form onSubmit={handleSubmit} className="flex gap-2">
                      <Input
                        value={input}
                        onChange={handleInputChange}
                        placeholder="Describe your symptoms or ask a health question..."
                        disabled={isLoading}
                        className="flex-1"
                      />
                      <Button type="submit" disabled={isLoading || !input.trim()}>
                        {isLoading ? "Sending..." : "Send"}
                      </Button>
                    </form>
                  </div>
                </Card>
              </div>

              {/* Sidebar */}
              <div className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">Quick Actions</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    {quickActions.slice(0, 3).map((action) => (
                      <Button
                        key={action.id}
                        variant="outline"
                        size="sm"
                        className="w-full justify-start text-left h-auto py-2"
                        onClick={() => handleQuickAction(action)}
                      >
                        <div className="flex items-center gap-2">
                          {action.icon}
                          <span className="text-xs">{action.label}</span>
                        </div>
                      </Button>
                    ))}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm text-red-600">Emergency</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-xs text-gray-600 mb-2">If you're experiencing a medical emergency:</p>
                    <Button variant="destructive" size="sm" className="w-full">
                      <Phone className="w-3 h-3 mr-1" />
                      Call 911
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="quick-actions" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {quickActions.map((action) => (
                <Card
                  key={action.id}
                  className="hover:shadow-md transition-shadow cursor-pointer"
                  onClick={() => handleQuickAction(action)}
                >
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="p-2 bg-blue-100 rounded-lg">{action.icon}</div>
                      <h3 className="font-semibold">{action.label}</h3>
                    </div>
                    <p className="text-sm text-gray-600">{action.prompt}</p>
                    <Badge variant="secondary" className="mt-3 text-xs">
                      {action.category}
                    </Badge>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="emergency" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="border-red-200">
                <CardHeader>
                  <CardTitle className="text-red-600 flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5" />
                    Emergency Contacts
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 bg-red-50 rounded-lg">
                    <h4 className="font-semibold text-red-800 mb-2">Immediate Emergency</h4>
                    <Button variant="destructive" className="w-full mb-2">
                      <Phone className="w-4 h-4 mr-2" />
                      Call 911
                    </Button>
                    <p className="text-sm text-red-700">
                      For life-threatening emergencies, severe injuries, or immediate medical attention.
                    </p>
                  </div>

                  <div className="p-4 bg-blue-50 rounded-lg">
                    <h4 className="font-semibold text-blue-800 mb-2">Poison Control</h4>
                    <Button variant="outline" className="w-full mb-2">
                      <Phone className="w-4 h-4 mr-2" />
                      1-800-222-1222
                    </Button>
                    <p className="text-sm text-blue-700">24/7 poison emergency helpline for poisoning emergencies.</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5" />
                    When to Seek Emergency Care
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="p-3 bg-red-50 rounded border-l-4 border-red-400">
                      <h5 className="font-semibold text-red-800">Call 911 Immediately:</h5>
                      <ul className="text-sm text-red-700 mt-1 space-y-1">
                        <li>• Chest pain or difficulty breathing</li>
                        <li>• Signs of stroke (face drooping, arm weakness, speech difficulty)</li>
                        <li>• Severe allergic reactions</li>
                        <li>• Unconsciousness or severe confusion</li>
                        <li>• Severe bleeding or major injuries</li>
                      </ul>
                    </div>

                    <div className="p-3 bg-yellow-50 rounded border-l-4 border-yellow-400">
                      <h5 className="font-semibold text-yellow-800">Seek Urgent Care:</h5>
                      <ul className="text-sm text-yellow-700 mt-1 space-y-1">
                        <li>• High fever with severe symptoms</li>
                        <li>• Persistent vomiting or severe dehydration</li>
                        <li>• Severe pain that doesn't improve</li>
                        <li>• Signs of serious infection</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

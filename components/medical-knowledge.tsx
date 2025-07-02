"use client"

import type React from "react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Heart, Brain, Shield, Activity } from "lucide-react"

interface MedicalTopic {
  id: string
  title: string
  description: string
  category: string
  icon: React.ReactNode
  keyPoints: string[]
}

const medicalTopics: MedicalTopic[] = [
  {
    id: "heart-health",
    title: "Heart Health",
    description: "Understanding cardiovascular wellness and prevention",
    category: "Cardiovascular",
    icon: <Heart className="w-5 h-5" />,
    keyPoints: [
      "Regular exercise strengthens the heart",
      "Healthy diet reduces cardiovascular risk",
      "Monitor blood pressure regularly",
      "Avoid smoking and excessive alcohol",
    ],
  },
  {
    id: "mental-wellness",
    title: "Mental Wellness",
    description: "Maintaining good mental health and emotional balance",
    category: "Mental Health",
    icon: <Brain className="w-5 h-5" />,
    keyPoints: [
      "Practice stress management techniques",
      "Maintain social connections",
      "Get adequate sleep (7-9 hours)",
      "Seek help when needed",
    ],
  },
  {
    id: "preventive-care",
    title: "Preventive Care",
    description: "Regular screenings and health maintenance",
    category: "Prevention",
    icon: <Shield className="w-5 h-5" />,
    keyPoints: [
      "Schedule regular check-ups",
      "Stay up-to-date with vaccinations",
      "Cancer screenings as recommended",
      "Dental and vision care",
    ],
  },
  {
    id: "fitness-nutrition",
    title: "Fitness & Nutrition",
    description: "Maintaining a healthy lifestyle through diet and exercise",
    category: "Lifestyle",
    icon: <Activity className="w-5 h-5" />,
    keyPoints: [
      "Balanced diet with fruits and vegetables",
      "150 minutes moderate exercise weekly",
      "Stay hydrated throughout the day",
      "Limit processed foods and sugar",
    ],
  },
]

export function MedicalKnowledge() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {medicalTopics.map((topic) => (
        <Card key={topic.id} className="hover:shadow-md transition-shadow">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-lg">{topic.icon}</div>
              <div>
                <CardTitle className="text-lg">{topic.title}</CardTitle>
                <Badge variant="secondary" className="mt-1">
                  {topic.category}
                </Badge>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 mb-4">{topic.description}</p>
            <div className="space-y-2">
              <h4 className="font-semibold text-sm">Key Points:</h4>
              <ul className="space-y-1">
                {topic.keyPoints.map((point, index) => (
                  <li key={index} className="text-sm text-gray-600 flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0"></span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

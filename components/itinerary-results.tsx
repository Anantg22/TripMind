"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, MapPin, Clock, DollarSign, Star, Download, Share } from "lucide-react"

interface ItineraryResultsProps {
  itinerary: string
  onBack: () => void
  destination?: string
}

export function ItineraryResults({ itinerary, onBack, destination }: ItineraryResultsProps) {
  const handleDownload = () => {
    const element = document.createElement("a")
    const file = new Blob([itinerary], { type: "text/plain" })
    element.href = URL.createObjectURL(file)
    element.download = "travel-itinerary.txt"
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "My Travel Itinerary",
          text: "Check out my AI-generated travel itinerary!",
          url: window.location.href,
        })
      } catch (error) {
        console.log("Error sharing:", error)
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href)
      alert("Link copied to clipboard!")
    }
  }

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <Button variant="outline" onClick={onBack} className="flex items-center gap-2 bg-transparent">
          <ArrowLeft className="h-4 w-4" />
          Back to Form
        </Button>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleShare} className="flex items-center gap-2 bg-transparent">
            <Share className="h-4 w-4" />
            Share
          </Button>
          <Button onClick={handleDownload} className="flex items-center gap-2">
            <Download className="h-4 w-4" />
            Download
          </Button>
        </div>
      </div>

      {/* Results Card */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-2xl font-bold flex items-center gap-2">
                <MapPin className="h-6 w-6 text-blue-600" />
                Your Personalized Itinerary
              </CardTitle>
              <CardDescription className="text-lg mt-2">
                AI-generated travel plan tailored to your preferences
              </CardDescription>
            </div>
            <Badge variant="secondary" className="text-sm">
              <Star className="h-3 w-3 mr-1" />
              AI Generated
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="prose prose-gray max-w-none">
            <div className="whitespace-pre-wrap text-gray-700 leading-relaxed">{itinerary}</div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <Clock className="h-8 w-8 text-blue-600 mx-auto mb-2" />
            <h3 className="font-semibold">Optimized Schedule</h3>
            <p className="text-sm text-gray-600">Efficient daily planning</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <DollarSign className="h-8 w-8 text-green-600 mx-auto mb-2" />
            <h3 className="font-semibold">Budget Friendly</h3>
            <p className="text-sm text-gray-600">Matches your budget range</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <Star className="h-8 w-8 text-yellow-600 mx-auto mb-2" />
            <h3 className="font-semibold">Personalized</h3>
            <p className="text-sm text-gray-600">Based on your interests</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

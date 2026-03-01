"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { ItineraryResults } from "@/components/itinerary-results"
import { Loader2, MapPin, Calendar, Users, DollarSign } from "lucide-react"

interface FormData {
  destination: string
  startDate: string
  endDate: string
  travelers: string
  budget: string
  interests: string[]
  additionalInfo: string
}

export function TravelPlannerForm() {
  const [formData, setFormData] = useState<FormData>({
    destination: "",
    startDate: "",
    endDate: "",
    travelers: "",
    budget: "",
    interests: [],
    additionalInfo: "",
  })
  const [isLoading, setIsLoading] = useState(false)
  const [itinerary, setItinerary] = useState<string | null>(null)

  const interests = [
    "Museums & Culture",
    "Food & Dining",
    "Outdoor Activities",
    "Nightlife",
    "Shopping",
    "Historical Sites",
    "Nature & Parks",
    "Adventure Sports",
    "Photography",
    "Local Experiences",
  ]

  const handleInterestChange = (interest: string, checked: boolean) => {
    setFormData((prev) => ({
      ...prev,
      interests: checked ? [...prev.interests, interest] : prev.interests.filter((i) => i !== interest),
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Calculate duration
    const duration = Math.ceil(
      (new Date(formData.endDate).getTime() - new Date(formData.startDate).getTime()) / 
      (1000 * 60 * 60 * 24)
    )

    try {
      const response = await fetch('/api/generate-itinerary', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          destination: formData.destination,
          days: duration.toString(),
          budget: formData.budget,
          interests: formData.interests,
          travelers: formData.travelers,
          additionalInfo: formData.additionalInfo,
        }),
      })

      if (!response.ok) throw new Error('Failed to generate itinerary')
      const { itinerary } = await response.json()
      setItinerary(itinerary)
    } catch (error) {
      console.error('Error:', error)
      // You might want to show an error toast here
    } finally {
      setIsLoading(false)
    }
  }

  if (itinerary) {
    return <ItineraryResults itinerary={itinerary} onBack={() => setItinerary(null)} />
  }

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardHeader className="text-center">
        <CardTitle className="text-3xl font-bold">Plan Your Trip</CardTitle>
        <CardDescription className="text-lg">
          Tell us about your dream destination and we'll create a personalized itinerary
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Destination and Dates */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <Label htmlFor="destination" className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                Destination
              </Label>
              <Input
                id="destination"
                placeholder="e.g., Paris, France"
                value={formData.destination}
                onChange={(e) => setFormData((prev) => ({ ...prev, destination: e.target.value }))}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="startDate" className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                Start Date
              </Label>
              <Input
                id="startDate"
                type="date"
                value={formData.startDate}
                onChange={(e) => setFormData((prev) => ({ ...prev, startDate: e.target.value }))}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="endDate">End Date</Label>
              <Input
                id="endDate"
                type="date"
                value={formData.endDate}
                onChange={(e) => setFormData((prev) => ({ ...prev, endDate: e.target.value }))}
                required
              />
            </div>
          </div>

          {/* Travelers and Budget */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="travelers" className="flex items-center gap-2">
                <Users className="h-4 w-4" />
                Number of Travelers
              </Label>
              <Select
                value={formData.travelers}
                onValueChange={(value) => setFormData((prev) => ({ ...prev, travelers: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select number of travelers" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">1 person</SelectItem>
                  <SelectItem value="2">2 people</SelectItem>
                  <SelectItem value="3-4">3-4 people</SelectItem>
                  <SelectItem value="5-8">5-8 people</SelectItem>
                  <SelectItem value="9+">9+ people</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="budget" className="flex items-center gap-2">
                <DollarSign className="h-4 w-4" />
                Budget Range
              </Label>
              <Select
                value={formData.budget}
                onValueChange={(value) => setFormData((prev) => ({ ...prev, budget: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select your budget" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="budget">Budget (Hostels, local transport, casual dining)</SelectItem>
                  <SelectItem value="mid-range">Mid-Range (3★ hotels, mix of tours & dining)</SelectItem>
                  <SelectItem value="premium">Premium (4★ hotels, guided tours, fine dining)</SelectItem>
                  <SelectItem value="luxury">Luxury (5★ hotels, private tours, premium experiences)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Interests */}
          <div className="space-y-4">
            <Label className="text-base font-medium">What are you interested in?</Label>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {interests.map((interest) => (
                <div key={interest} className="flex items-center space-x-2">
                  <Checkbox
                    id={interest}
                    checked={formData.interests.includes(interest)}
                    onCheckedChange={(checked) => handleInterestChange(interest, checked as boolean)}
                  />
                  <Label htmlFor={interest} className="text-sm font-normal cursor-pointer">
                    {interest}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          {/* Additional Information */}
          <div className="space-y-2">
            <Label htmlFor="additionalInfo">Additional Information (Optional)</Label>
            <Textarea
              id="additionalInfo"
              placeholder="Any specific requirements, dietary restrictions, accessibility needs, or special occasions?"
              value={formData.additionalInfo}
              onChange={(e) => setFormData((prev) => ({ ...prev, additionalInfo: e.target.value }))}
              rows={3}
            />
          </div>

          <Button type="submit" className="w-full py-6 text-lg font-semibold" disabled={isLoading}>
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Generating Your Perfect Itinerary...
              </>
            ) : (
              "Generate My Itinerary"
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}

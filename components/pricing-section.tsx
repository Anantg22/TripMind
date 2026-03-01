import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Check, Zap, Crown, Rocket } from "lucide-react"

export function PricingSection() {
  const plans = [
    {
      name: "Explorer",
      price: "Free",
      description: "Perfect for trying out our AI travel planner",
      icon: <Zap className="h-6 w-6" />,
      features: ["3 itineraries per month", "Basic AI recommendations", "Standard destinations", "Email support"],
      buttonText: "Get Started",
      popular: false,
    },
    {
      name: "Adventurer",
      price: "$9.99",
      period: "/month",
      description: "For frequent travelers who want more detailed plans",
      icon: <Rocket className="h-6 w-6" />,
      features: [
        "25 itineraries per month",
        "Advanced AI recommendations",
        "All destinations worldwide",
        "Detailed daily schedules",
        "Budget optimization",
        "Priority email support",
      ],
      buttonText: "Start Free Trial",
      popular: true,
    },
    {
      name: "Globetrotter",
      price: "$24.99",
      period: "/month",
      description: "For travel professionals and enthusiasts",
      icon: <Crown className="h-6 w-6" />,
      features: [
        "Unlimited itineraries",
        "Premium AI with local insights",
        "Multi-city trip planning",
        "Real-time updates",
        "Custom travel preferences",
        "Phone & chat support",
        "Export to PDF/Calendar",
        "Team collaboration",
      ],
      buttonText: "Go Premium",
      popular: false,
    },
  ]

  return (
    <div className="space-y-12">
      <div className="text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Choose Your Travel Planning Experience</h2>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          From casual explorers to professional travel planners, we have the perfect plan for your needs
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {plans.map((plan, index) => (
          <Card key={index} className={`relative ${plan.popular ? "ring-2 ring-blue-600 shadow-lg scale-105" : ""}`}>
            {plan.popular && (
              <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-blue-600">Most Popular</Badge>
            )}
            <CardHeader className="text-center pb-4">
              <div className="flex justify-center mb-4">
                <div
                  className={`p-3 rounded-full ${plan.popular ? "bg-blue-100 text-blue-600" : "bg-gray-100 text-gray-600"}`}
                >
                  {plan.icon}
                </div>
              </div>
              <CardTitle className="text-2xl font-bold">{plan.name}</CardTitle>
              <div className="text-3xl font-bold text-gray-900">
                {plan.price}
                {plan.period && <span className="text-lg font-normal text-gray-600">{plan.period}</span>}
              </div>
              <CardDescription className="text-base">{plan.description}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <ul className="space-y-3">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center gap-3">
                    <Check className="h-4 w-4 text-green-600 flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
              <Button
                className={`w-full py-6 text-lg font-semibold ${
                  plan.popular ? "bg-blue-600 hover:bg-blue-700" : "bg-gray-900 hover:bg-gray-800"
                }`}
              >
                {plan.buttonText}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="text-center space-y-4">
        <p className="text-gray-600">All plans include our core AI travel planning features and regular updates</p>
        <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-500">
          <span>✓ 30-day money-back guarantee</span>
          <span>✓ Cancel anytime</span>
          <span>✓ Secure payment processing</span>
        </div>
      </div>
    </div>
  )
}

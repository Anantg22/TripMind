import { OpenAI } from "openai";
import type { NextApiRequest, NextApiResponse } from "next";

// Define TypeScript types for the request body
interface ItineraryRequest {
  destination: string;
  days: string;
  budget: string;
  interests: string[];
}

// Initialize OpenAI with environment variable
const openai = new OpenAI({
  apiKey: process.env.OPENROUTER_API_KEY,
  baseURL: "https://openrouter.ai/api/v1",  // OpenRouter's API base URL
  defaultHeaders: {
    "HTTP-Referer": "http://localhost:3000/",  // Or your production domain
    "X-Title": "Travel Planner App",
  },
});

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<{ itinerary?: string; error?: string }>
) {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'POST')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')

  if (req.method === 'OPTIONS') {
    return res.status(200).end()
  }
  // Allow only POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({ error: "Method not allowed" });
  }

  // Validate request body
  const { destination, days, budget, interests }: ItineraryRequest = req.body;
  if (!destination || !days || !budget || !interests) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  try {
    // Generate the prompt
    const prompt = `Generate a detailed ${days}-day travel itinerary for ${destination} for a ${budget} traveler interested in ${interests.join(", ")}. Include:
    - Day-by-day schedule
    - Must-visit attractions
    - Food recommendations
    - Estimated costs`;

    // Call OpenAI API
    const response = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: prompt }],
      
    });

    // Return the generated itinerary
    const itinerary = response.choices[0]?.message?.content;
    if (!itinerary) {
      throw new Error("No itinerary generated");
    }

    res.status(200).json({ itinerary });
  } catch (error) {
    console.error("OpenAI API error:", error);
    res.status(500).json({ error: "Failed to generate itinerary" });
  }
}
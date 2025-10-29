// services/mistralService.js
import fetch from "node-fetch";
import dotenv from "dotenv";

dotenv.config();

const MISTRAL_API_URL = "https://api.mistral.ai/v1/chat/completions"; // adjust if using a different endpoint

export async function getTherapyResponse(userMessage) {
  try {
    const response = await fetch(MISTRAL_API_URL, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.MISTRAL_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "mistral-medium", // or whichever you plan to use
        messages: [
          {
            role: "system",
            content:
              "You are a compassionate therapist AI helping users reflect on their thoughts, emotions, and experiences.",
          },
          {
            role: "user",
            content: userMessage,
          },
        ],
      }),
    });

    const data = await response.json();
    return data?.choices?.[0]?.message?.content || "I'm here with you. Could you tell me more?";
  } catch (error) {
    console.error("Error communicating with Mistral:", error);
    return "Sorry, I’m having trouble responding right now.";
  }
}

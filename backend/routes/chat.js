import express from "express";
import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from "dotenv";

dotenv.config();

const router = express.Router();
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const MODEL_NAME = 'gemini-2.5-flash';

router.post("/", async (req, res) => {
  try {
    const { message, analysisContext } = req.body;

    // Validate input
    if (!message || typeof message !== 'string' || message.trim() === '') {
      return res.status(400).json({ 
        success: false,
        error: 'Valid message is required' 
      });
    }

    console.log('💬 Chat request:', message.substring(0, 50) + '...');

    // Initialize Gemini model
    const model = genAI.getGenerativeModel({ model: MODEL_NAME });

    // Create context-aware prompt
    const chatPrompt = `You are a friendly, knowledgeable skincare expert assistant.

${analysisContext ? `Previous Skin Analysis:
${JSON.stringify(analysisContext, null, 2)}

` : ''}User's Question: ${message}

Instructions:
1. Answer in a warm, conversational tone
2. Be specific and actionable
3. Reference the user's previous analysis when relevant
4. Recommend affordable products available in India (Minimalist, The Derma Co, Cetaphil, Plum, Re'equil, Neutrogena, Himalaya)
5. For serious medical concerns, advise consulting a dermatologist
6. Keep responses concise (2-4 sentences) unless more detail is requested
7. Remain professional and evidence-based

Provide a helpful, accurate response:`;

    console.log('Sending request to Gemini API...');

    const result = await model.generateContent(chatPrompt);
    const response = await result.response;
    const text = response.text();

    console.log('✅ Chat response generated');

    res.json({ 
      success: true, 
      response: text,
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('❌ Error in chat:', error.message);
    
    // Provide helpful error message
    let errorMessage = 'Failed to get chat response';
    if (error.message.includes('404')) {
      errorMessage = 'Model not found. Please check your API configuration.';
    } else if (error.message.includes('API key')) {
      errorMessage = 'Invalid API key. Please check your .env file.';
    }
    
    res.status(500).json({ 
      success: false,
      error: errorMessage,
      details: error.message 
    });
  }
});

export default router;
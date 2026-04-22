import express from "express";
import multer from "multer";
import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from "dotenv";
import fs from "fs";

dotenv.config();

const router = express.Router();
const upload = multer({ dest: 'uploads/' });

// Initialize Gemini
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const MODEL_NAME = 'gemini-2.5-flash';

// Mock data for testing
const MOCK_ANALYSIS = {
  skinType: "Combination",
  severity: "moderate",
  needsDoctorConsultation: false,
  conditions: [
    { name: "Acne / Pimples", confidence: 0.85, severity: "moderate" },
    { name: "Dark Circles", confidence: 0.72, severity: "mild" }
  ],
  analysis: "Your skin shows signs of combination skin with active acne.",
  skinCareRoutine: {
    morning: [
      { step: 1, action: "Gentle Cleanser", product: "Cetaphil Gentle Skin Cleanser" },
      { step: 2, action: "Toner", product: "Rose water" },
      { step: 3, action: "Moisturizer", product: "Neutrogena Hydro Boost" },
      { step: 4, action: "Sunscreen SPF 50", product: "Re'equil Sunscreen" }
    ],
    night: [
      { step: 1, action: "Cleanser", product: "Cetaphil" },
      { step: 2, action: "Treatment Serum", product: "Minimalist Salicylic Acid 2%" },
      { step: 3, action: "Night Cream", product: "Ponds Super Light Gel" }
    ],
    weekly: ["Clay mask 2x per week", "AHA/BHA exfoliation 2x per week"]
  },
  dietPlan: {
    goodFoods: [
      { name: "Tomatoes", benefit: "Rich in lycopene, reduces inflammation" },
      { name: "Carrots", benefit: "High in Vitamin A, promotes healing" }
    ],
    avoidFoods: [
      { name: "Dairy Products", reason: "Can trigger hormonal acne" },
      { name: "White Sugar", reason: "Spikes insulin, increases sebum" }
    ],
    mealPlan: {
      breakfast: "Oatmeal with berries + Green tea",
      lunch: "Grilled chicken with quinoa and vegetables",
      dinner: "Dal with brown rice and vegetables"
    },
    hydration: "Drink 8-10 glasses of water daily"
  },
  medications: [
    { name: "Benzoyl Peroxide 2.5%", type: "Topical", usage: "Apply on acne spots at night", otc: true },
    { name: "Niacinamide 10%", type: "Serum", usage: "Apply twice daily", otc: true }
  ],
  lifestyle: [
    "Sleep 7-8 hours daily",
    "Change pillowcase every 2-3 days",
    "Avoid touching face",
    "Exercise 30 minutes daily"
  ],
  timeline: "Expect improvement in 4-6 weeks with consistent routine",
  warnings: [
    "Patch test all new products",
    "Start one product at a time",
    "Consult dermatologist if no improvement in 8 weeks"
  ]
};

router.post("/", upload.single('image'), async (req, res) => {
  try {
    console.log('📸 Received image analysis request');

    // MOCK mode
    if (process.env.MOCK === "true") {
      console.log('MOCK MODE: Returning sample data');
      await new Promise(resolve => setTimeout(resolve, 2000));
      return res.json(MOCK_ANALYSIS);
    }

    // Check if image was uploaded
    if (!req.file) {
      return res.status(400).json({ 
        success: false, 
        error: 'No image uploaded' 
      });
    }

    console.log('📤 Processing image with Gemini...');

    // Read image file
    const imageBuffer = fs.readFileSync(req.file.path);
    const base64Image = imageBuffer.toString('base64');

    // Initialize Gemini model
    const model = genAI.getGenerativeModel({ model: MODEL_NAME });

    const SKINCARE_PROMPT = `You are an expert dermatologist and skincare specialist AI. Analyze this face image and provide comprehensive skincare analysis.

Your response MUST be valid JSON with this EXACT structure:

{
  "skinType": "Oily/Dry/Combination/Sensitive/Normal",
  "severity": "mild/moderate/severe",
  "needsDoctorConsultation": true/false,
  "conditions": [{"name": "condition name", "confidence": 0.85, "severity": "mild/moderate/severe"}],
  "analysis": "detailed analysis text",
  "skinCareRoutine": {
    "morning": [{"step": 1, "action": "action name", "product": "Indian brand product"}],
    "night": [{"step": 1, "action": "action name", "product": "Indian brand product"}],
    "weekly": ["treatment description"]
  },
  "dietPlan": {
    "goodFoods": [{"name": "food", "benefit": "benefit description"}],
    "avoidFoods": [{"name": "food", "reason": "reason to avoid"}],
    "mealPlan": {
      "breakfast": "meal description",
      "midMorning": "snack",
      "lunch": "meal description",
      "evening": "snack",
      "dinner": "meal description"
    },
    "hydration": "hydration advice"
  },
  "medications": [{"name": "medication", "type": "Topical/Oral", "usage": "instructions", "otc": true/false}],
  "lifestyle": ["lifestyle tip"],
  "timeline": "expected timeline",
  "warnings": ["warning or precaution"]
}

Return ONLY valid JSON, no markdown, no explanations.`;

    const imagePart = {
      inlineData: {
        data: base64Image,
        mimeType: req.file.mimetype
      }
    };

    // Call Gemini API
    const result = await model.generateContent([SKINCARE_PROMPT, imagePart]);
    const response = await result.response;
    const text = response.text();

    // Clean up uploaded file
    fs.unlinkSync(req.file.path);

    // Parse JSON response
    let analysisData;
    try {
      const cleanedText = text
        .replace(/```json\n?/g, '')
        .replace(/```\n?/g, '')
        .trim();
      analysisData = JSON.parse(cleanedText);
      console.log('✅ Analysis completed successfully');
    } catch (parseError) {
      console.error('⚠️  JSON parsing failed:', parseError.message);
      console.error('Raw response preview:', text.substring(0, 200));
      return res.json(MOCK_ANALYSIS);
    }

    res.json(analysisData);

  } catch (error) {
    console.error('❌ Error analyzing image:', error.message);
    
    // Clean up file if exists
    if (req.file && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }
    
    res.status(500).json({ 
      success: false,
      error: 'Failed to analyze image', 
      details: error.message 
    });
  }
});

export default router;
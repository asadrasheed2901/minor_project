import express from 'express';
import cors from 'cors';
import multer from 'multer';
import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';
import fs from 'fs';

dotenv.config();

const app = express();
const upload = multer({ dest: 'uploads/' });

app.use(cors());
app.use(express.json({ limit: '50mb' }));

// Use gemini-2.5-flash which supports both text and vision
const MODEL_NAME = 'gemini-2.5-flash';

// Initialize Gemini API
let genAI;
if (process.env.MOCK !== 'true') {
  if (!process.env.GEMINI_API_KEY) {
    console.error('❌ ERROR: GEMINI_API_KEY not found in .env file');
    process.exit(1);
  }
  genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  console.log('✅ Gemini API initialized with model:', MODEL_NAME);
}

// MOCK DATA for testing
const MOCK_ANALYSIS = {
  skinType: "Combination",
  severity: "moderate",
  needsDoctorConsultation: false,
  conditions: [
    { name: "Acne / Pimples", confidence: 0.85, severity: "moderate" },
    { name: "Dark Circles", confidence: 0.72, severity: "mild" },
    { name: "Oily T-Zone", confidence: 0.68, severity: "mild" }
  ],
  analysis: "Your skin shows signs of combination skin with active acne in the T-zone, mild dark circles under eyes, and some hyperpigmentation. The acne appears to be hormonal and moderate in severity.",
  
  skinCareRoutine: {
    morning: [
      { step: 1, action: "Gentle Cleanser", product: "Cetaphil Gentle Skin Cleanser or Himalaya Purifying Neem Face Wash" },
      { step: 2, action: "Toner", product: "Rose water or Plum Green Tea Toner" },
      { step: 3, action: "Vitamin C Serum", product: "The Derma Co 10% Vitamin C or Minimalist Vitamin C" },
      { step: 4, action: "Moisturizer", product: "Neutrogena Hydro Boost Water Gel" },
      { step: 5, action: "Sunscreen SPF 50", product: "Re'equil Ultra Matte Dry Touch Sunscreen" }
    ],
    night: [
      { step: 1, action: "Oil Cleanser", product: "Plum E-Luminence Cleansing Balm" },
      { step: 2, action: "Foam Cleanser", product: "Cetaphil or Simple Refreshing Face Wash" },
      { step: 3, action: "Toner", product: "Niacinamide toner" },
      { step: 4, action: "Treatment Serum", product: "Minimalist Salicylic Acid 2%" },
      { step: 5, action: "Night Cream", product: "Ponds Super Light Gel or Plum Green Tea Moisturizer" }
    ],
    weekly: [
      "Clay mask (Aztec Healing Clay with apple cider vinegar) - 2x per week",
      "Gentle chemical exfoliation with AHA/BHA - 2x per week",
      "Hydrating sheet mask - 1x per week"
    ]
  },
  
  dietPlan: {
    goodFoods: [
      { name: "Tomatoes", benefit: "Rich in lycopene which reduces acne inflammation and protects from sun damage" },
      { name: "Carrots", benefit: "High in beta-carotene (Vitamin A) that promotes skin healing and prevents clogged pores" },
      { name: "Spinach", benefit: "Iron and vitamin K help reduce dark circles and improve blood circulation" },
      { name: "Blueberries", benefit: "Antioxidants fight free radicals and prevent premature aging" },
      { name: "Walnuts", benefit: "Omega-3 fatty acids reduce inflammation and balance oil production" },
      { name: "Green Tea", benefit: "Polyphenols reduce sebum production and fight acne-causing bacteria" },
      { name: "Sweet Potatoes", benefit: "Vitamin A regulates oil production and prevents breakouts" },
      { name: "Cucumber", benefit: "Hydrating and cooling, reduces puffiness and soothes skin" },
      { name: "Papaya", benefit: "Enzymes help exfoliate dead skin and brighten complexion" },
      { name: "Almonds", benefit: "Vitamin E protects skin from oxidative stress and UV damage" }
    ],
    avoidFoods: [
      { name: "Dairy Products (Milk, Cheese)", reason: "Contains hormones that trigger oil glands and cause hormonal acne" },
      { name: "White Sugar & Sweets", reason: "Spikes insulin levels leading to increased sebum and inflammation" },
      { name: "White Bread & Pasta", reason: "High glycemic index causes blood sugar spikes that worsen acne" },
      { name: "Fried Foods & Fast Food", reason: "Trans fats increase inflammation and clog pores" },
      { name: "Processed Snacks", reason: "High sodium causes water retention, puffiness and worsens dark circles" },
      { name: "Alcohol", reason: "Dehydrates skin, dilates blood vessels causing redness" },
      { name: "Excess Coffee", reason: "Increases cortisol (stress hormone) which triggers breakouts" }
    ],
    mealPlan: {
      breakfast: "Oatmeal topped with blueberries, walnuts and honey + Green tea",
      midMorning: "Carrot and cucumber sticks with hummus",
      lunch: "Grilled fish or chicken with quinoa, spinach salad and tomatoes",
      evening: "Handful of almonds and an apple",
      dinner: "Moong dal soup with mixed vegetables (sweet potato, broccoli, carrots) + brown rice roti"
    },
    hydration: "Drink 8-10 glasses of water daily. Add lemon or cucumber slices for extra vitamin C and detox benefits. Green tea counts towards hydration!"
  },
  
  medications: [
    { name: "Benzoyl Peroxide 2.5% Gel", type: "Topical", usage: "Apply on clean, dry acne spots at night. Start 2-3x per week", otc: true },
    { name: "Adapalene 0.1% Gel", type: "Topical", usage: "Thin layer on entire face at night. Use pea-sized amount. Start slow!", otc: true },
    { name: "Niacinamide 10% Serum", type: "Serum", usage: "Apply twice daily before moisturizer for oil control", otc: true },
    { name: "Vitamin C 1000mg", type: "Oral Supplement", usage: "One tablet daily with breakfast for skin brightening", otc: true },
    { name: "Caffeine Eye Serum 5%", type: "Topical", usage: "Gently pat around eyes twice daily for dark circles", otc: true }
  ],
  
  lifestyle: [
    "Sleep 7-8 hours daily - skin repairs itself during deep sleep",
    "Change pillowcase every 2-3 days to prevent bacteria buildup that causes acne",
    "Avoid touching your face throughout the day - hands carry bacteria and oils",
    "Exercise 30 minutes daily - improves blood circulation and gives natural glow",
    "Practice stress management through yoga or meditation - stress triggers cortisol and breakouts",
    "Remove ALL makeup before sleeping - use double cleansing method",
    "Clean your phone screen daily - it touches your face and harbors bacteria",
    "Drink water first thing in morning - flushes out toxins"
  ],
  
  timeline: "You should see visible improvement in skin texture and reduced breakouts within 4-6 weeks with consistent routine. Acne marks and hyperpigmentation may take 3-6 months to fade significantly. Dark circles improve in 6-8 weeks with proper sleep and diet.",
  
  warnings: [
    "Patch test ALL new products on your inner arm for 24 hours before applying to face",
    "Start with ONE active ingredient at a time (wait 2 weeks before adding another)",
    "If you experience severe burning, redness or allergic reaction, stop immediately and consult dermatologist",
    "Retinoids (Adapalene) make skin sun-sensitive - NEVER skip sunscreen",
    "If acne suddenly worsens, becomes painful (cystic), or you see no improvement in 8 weeks, consult a dermatologist"
  ]
};

// API Route: Analyze Image
app.post('/api/analyze', upload.single('image'), async (req, res) => {
  try {
    console.log('📸 Received image analysis request');
    
    // If MOCK mode is enabled
    if (process.env.MOCK === 'true') {
      console.log('MOCK MODE: Returning sample data');
      await new Promise(resolve => setTimeout(resolve, 2000));
      return res.json(MOCK_ANALYSIS);
    }

    // Real API mode
    if (!req.file) {
      return res.status(400).json({ error: 'No image uploaded' });
    }

    console.log('📤 Processing image with Gemini API...');
    
    const imageBuffer = fs.readFileSync(req.file.path);
    const base64Image = imageBuffer.toString('base64');

    const model = genAI.getGenerativeModel({ model: MODEL_NAME });

    const SKINCARE_PROMPT = `You are an expert dermatologist and skincare specialist AI. Analyze the uploaded face image and provide a comprehensive skincare analysis.

Your response MUST be in valid JSON format with this exact structure:

{
  "skinType": "string (Oily/Dry/Combination/Sensitive/Normal)",
  "severity": "string (mild/moderate/severe)",
  "needsDoctorConsultation": boolean,
  "conditions": [{"name": "condition", "confidence": 0.0-1.0, "severity": "mild/moderate/severe"}],
  "analysis": "string",
  "skinCareRoutine": {
    "morning": [{"step": 1, "action": "name", "product": "Indian products"}],
    "night": [{"step": 1, "action": "name", "product": "Indian products"}],
    "weekly": ["treatments"]
  },
  "dietPlan": {
    "goodFoods": [{"name": "food", "benefit": "specific benefit"}],
    "avoidFoods": [{"name": "food", "reason": "why avoid"}],
    "mealPlan": {"breakfast": "", "midMorning": "", "lunch": "", "evening": "", "dinner": ""},
    "hydration": "string"
  },
  "medications": [{"name": "", "type": "", "usage": "", "otc": boolean}],
  "lifestyle": ["tips"],
  "timeline": "string",
  "warnings": ["warnings"]
}

IMPORTANT: Return ONLY the JSON object, no additional text or markdown formatting.`;

    const imagePart = {
      inlineData: {
        data: base64Image,
        mimeType: req.file.mimetype
      }
    };

    const result = await model.generateContent([SKINCARE_PROMPT, imagePart]);
    const response = await result.response;
    const text = response.text();

    // Clean up uploaded file
    fs.unlinkSync(req.file.path);

    let analysisData;
    try {
      const cleanedText = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
      analysisData = JSON.parse(cleanedText);
      console.log('✅ Image analysis completed successfully');
    } catch (parseError) {
      console.error('⚠️  JSON Parse Error:', parseError.message);
      console.error('Raw response:', text.substring(0, 200));
      return res.json(MOCK_ANALYSIS);
    }

    res.json(analysisData);

  } catch (error) {
    console.error('❌ Error analyzing image:', error.message);
    
    // Clean up file if it exists
    if (req.file && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }
    
    res.status(500).json({ 
      error: 'Failed to analyze image', 
      details: error.message 
    });
  }
});

// API Route: Chat
app.post('/api/chat', async (req, res) => {
  try {
    const { message, analysisContext } = req.body;

    if (!message || typeof message !== 'string' || message.trim() === '') {
      return res.status(400).json({ error: 'Valid message is required' });
    }

    console.log('💬 Chat request:', message.substring(0, 50) + '...');

    // If MOCK mode
    if (process.env.MOCK === 'true') {
      console.log('MOCK MODE: Generating mock chat response');
      
      let mockResponse = '';
      const lowerMsg = message.toLowerCase();
      
      if (lowerMsg.includes('food') || lowerMsg.includes('diet') || lowerMsg.includes('eat')) {
        mockResponse = 'Great question about diet! Based on your skin type, I recommend eating plenty of tomatoes, carrots, and leafy greens. These are rich in antioxidants that help fight acne. Avoid dairy and sugary foods as they can trigger breakouts. Would you like specific meal suggestions?';
      } else if (lowerMsg.includes('product') || lowerMsg.includes('recommend')) {
        mockResponse = 'For your combination skin with acne, I recommend starting with:\n\n1. Cetaphil Gentle Cleanser - great for daily use\n2. Minimalist Niacinamide 10% - helps control oil\n3. Re\'equil Sunscreen - non-comedogenic SPF 50\n\nAll available on Amazon/Nykaa! Start with one product at a time.';
      } else if (lowerMsg.includes('doctor') || lowerMsg.includes('severe')) {
        mockResponse = 'Based on your moderate acne, you can try OTC treatments first. However, consult a dermatologist if:\n- Acne becomes painful or cystic\n- No improvement after 8 weeks\n- Severe scarring develops\n- You experience severe reactions';
      } else if (lowerMsg.includes('routine') || lowerMsg.includes('use')) {
        mockResponse = 'Here\'s your routine order:\n\nMorning: Cleanser → Toner → Vitamin C → Moisturizer → Sunscreen\n\nNight: Cleanser → Toner → Treatment (Salicylic Acid) → Moisturizer\n\nWait 30 seconds between each step for better absorption!';
      } else if (lowerMsg.includes('hello') || lowerMsg.includes('hi') || lowerMsg.includes('hey')) {
        mockResponse = 'Hello! I\'m here to help with your skincare journey! Based on your analysis, you have combination skin with moderate acne. What would you like to know? I can help with:\n- Product recommendations\n- Diet advice\n- Routine tips\n- When to see a doctor';
      } else {
        mockResponse = 'That\'s a great question! Based on your skin analysis showing combination skin with acne, here\'s what I suggest:\n\n- Focus on oil control in T-zone\n- Keep the routine consistent for 4-6 weeks\n- Don\'t forget sunscreen daily\n\nWould you like me to elaborate on any specific aspect?';
      }
      
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      return res.json({ 
        success: true, 
        response: mockResponse,
        timestamp: new Date().toISOString()
      });
    }

    // Real API mode
    const model = genAI.getGenerativeModel({ model: MODEL_NAME });

    const chatPrompt = `You are a friendly, knowledgeable skincare expert assistant. 

${analysisContext ? `Previous Skin Analysis:
${JSON.stringify(analysisContext, null, 2)}

` : ''}User's Question: ${message}

Instructions:
1. Answer in a warm, conversational tone
2. Be specific and actionable
3. Reference the user's previous analysis when relevant
4. If asked about products, recommend affordable options available in India (brands like Minimalist, The Derma Co, Cetaphil, Plum, Re'equil, Neutrogena)
5. If the question is about serious medical concerns, advise consulting a dermatologist
6. Keep responses concise (2-4 sentences) unless more detail is requested
7. Remain professional and evidence-based

Provide a helpful, accurate response:`;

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
    res.status(500).json({ 
      success: false,
      error: 'Failed to get chat response', 
      details: error.message 
    });
  }
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    message: 'SkinCare AI Backend is running!',
    mode: process.env.MOCK === 'true' ? 'MOCK' : 'LIVE',
    model: MODEL_NAME,
    timestamp: new Date().toISOString()
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ 
    error: 'Internal server error',
    message: err.message 
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log('\n' + '='.repeat(60));
  console.log(`🚀 SkinSense AI Backend Server`);
  console.log('='.repeat(60));
  console.log(`📍 Server URL: http://localhost:${PORT}`);
  console.log(`📊 Mode: ${process.env.MOCK === 'true' ? 'MOCK (Demo Data)' : 'LIVE (Real Gemini API)'}`);
  console.log(`🤖 Model: ${MODEL_NAME}`);
  console.log(`🔑 API Key: ${process.env.GEMINI_API_KEY ? 'Configured ✅' : 'Missing ❌'}`);
  console.log('='.repeat(60) + '\n');
});
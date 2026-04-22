import dotenv from 'dotenv';

dotenv.config();

async function listAvailableModels() {
  console.log('🔍 Checking available Gemini models for your API key...\n');
  
  const apiKey = process.env.GEMINI_API_KEY;
  
  if (!apiKey) {
    console.error('❌ GEMINI_API_KEY not found in .env file');
    return;
  }
  
  console.log(`API Key: ${apiKey.substring(0, 10)}...${apiKey.slice(-4)}\n`);
  
  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`
    );
    
    if (!response.ok) {
      const errorText = await response.text();
      console.error(`❌ HTTP ${response.status}: ${response.statusText}`);
      console.error('Error details:', errorText);
      
      if (response.status === 403 || response.status === 401) {
        console.error('\n💡 Your API key appears to be invalid or not activated.');
        console.error('   1. Make sure you copied the ENTIRE key from Google AI Studio');
        console.error('   2. Check if the API key is enabled (not deleted/disabled)');
        console.error('   3. Try generating a completely new API key');
      }
      return;
    }
    
    const data = await response.json();
    
    if (!data.models || data.models.length === 0) {
      console.log('⚠️  No models found!');
      console.log('\nPossible reasons:');
      console.log('1. API key needs to be activated (try using it in AI Studio first)');
      console.log('2. You need to accept Terms of Service at https://aistudio.google.com');
      console.log('3. Your region might not have access yet');
      return;
    }
    
    console.log(`✅ Found ${data.models.length} available models!\n`);
    console.log('=' .repeat(80));
    
    const textModels = [];
    const visionModels = [];
    
    data.models.forEach((model) => {
      const methods = model.supportedGenerationMethods || [];
      const supportsGenerate = methods.includes('generateContent');
      
      if (supportsGenerate) {
        const modelInfo = {
          name: model.name.replace('models/', ''),
          fullName: model.name,
          displayName: model.displayName || 'N/A',
          methods: methods.join(', ')
        };
        
        if (model.name.includes('vision')) {
          visionModels.push(modelInfo);
        } else {
          textModels.push(modelInfo);
        }
      }
    });
    
    if (textModels.length > 0) {
      console.log('\n📝 TEXT GENERATION MODELS (for chat):');
      console.log('-'.repeat(80));
      textModels.forEach((model, index) => {
        console.log(`\n${index + 1}. ${model.name}`);
        console.log(`   Display Name: ${model.displayName}`);
        console.log(`   Full Name: ${model.fullName}`);
        console.log(`   Methods: ${model.methods}`);
      });
      
      console.log('\n\n🎯 RECOMMENDED FOR YOUR server.js:');
      console.log('=' .repeat(80));
      console.log(`const MODEL_NAME = '${textModels[0].name}';`);
      console.log('=' .repeat(80));
    }
    
    if (visionModels.length > 0) {
      console.log('\n\n👁️  VISION MODELS (for image analysis):');
      console.log('-'.repeat(80));
      visionModels.forEach((model, index) => {
        console.log(`\n${index + 1}. ${model.name}`);
        console.log(`   Display Name: ${model.displayName}`);
        console.log(`   Full Name: ${model.fullName}`);
        console.log(`   Methods: ${model.methods}`);
      });
    }
    
    console.log('\n\n📋 ALL AVAILABLE MODELS (raw data):');
    console.log('-'.repeat(80));
    data.models.forEach((model) => {
      console.log(`- ${model.name}`);
    });
    
  } catch (error) {
    console.error('❌ Error:', error.message);
    console.error('\nFull error:', error);
  }
}

listAvailableModels();
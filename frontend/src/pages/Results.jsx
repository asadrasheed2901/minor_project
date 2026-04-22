import React, { useState, useEffect, useRef } from 'react';
import { Send, User, FileText, AlertCircle, Calendar, Pill, Apple, Droplet, Sun, Moon, CheckCircle, XCircle, Bot } from 'lucide-react';

export default function Results() {
  const [activeTab, setActiveTab] = useState('overview');
  const [chatMessage, setChatMessage] = useState('');
  const [messages, setMessages] = useState([
    { role: 'bot', text: "Hello! I've analyzed your skin. Do you have any questions about the report or your routine?" }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);
  
  // Mock patient data
  const analysis = {
    skinType: "Combination",
    severity: "Moderate",
    confidence: 85,
    analysisDate: "October 5, 2025",
    conditions: [
      { name: "Acne/Pimples", severity: "Moderate", confidence: 85 },
      { name: "Dark Circles", severity: "Mild", confidence: 72 },
      { name: "Oily T-Zone", severity: "Mild", confidence: 68 }
    ],
    skinCareRoutine: {
      morning: [
        { step: 1, action: "Gentle Cleanser", product: "Cetaphil Gentle Skin Cleanser" },
        { step: 2, action: "Toner", product: "Rose water or Plum Green Tea Toner" },
        { step: 3, action: "Vitamin C Serum", product: "The Derma Co 10% Vitamin C" },
        { step: 4, action: "Moisturizer", product: "Neutrogena Hydro Boost Water Gel" },
        { step: 5, action: "Sunscreen SPF 50", product: "Re'equil Ultra Matte Sunscreen" }
      ],
      night: [
        { step: 1, action: "Oil Cleanser", product: "Plum E-Luminence Cleansing Balm" },
        { step: 2, action: "Foam Cleanser", product: "Cetaphil Face Wash" },
        { step: 3, action: "Toner", product: "Niacinamide toner" },
        { step: 4, action: "Treatment Serum", product: "Minimalist Salicylic Acid 2%" },
        { step: 5, action: "Night Cream", product: "Ponds Super Light Gel" }
      ]
    },
    dietPlan: {
      goodFoods: ["Tomatoes", "Carrots", "Spinach", "Blueberries", "Walnuts", "Green Tea"],
      avoidFoods: ["Dairy Products", "White Sugar", "Fried Foods", "Processed Snacks", "Alcohol"]
    },
    medications: [
      { name: "Benzoyl Peroxide 2.5% Gel", usage: "Apply on acne spots at night" },
      { name: "Niacinamide 10% Serum", usage: "Apply twice daily before moisturizer" }
    ]
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: FileText },
    { id: 'routine', label: 'Routine', icon: Calendar },
    { id: 'diet', label: 'Diet Plan', icon: Apple },
    { id: 'medications', label: 'Medications', icon: Pill }
  ];

  const handleSendMessage = async () => {
    if (!chatMessage.trim()) return;

    const userMsg = { role: 'user', text: chatMessage };
    setMessages(prev => [...prev, userMsg]);
    setChatMessage('');
    setIsTyping(true);

    try {
      const response = await fetch('http://localhost:5000/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: chatMessage,
          analysisContext: analysis
        })
      });

      const data = await response.json();
      if (data.success) {
        setMessages(prev => [...prev, { role: 'bot', text: data.response }]);
      } else {
        setMessages(prev => [...prev, { role: 'bot', text: "I'm sorry, I'm having trouble responding right now. Please try again later." }]);
      }
    } catch (error) {
      console.error('Chat error:', error);
      setMessages(prev => [...prev, { role: 'bot', text: "I'm sorry, I'm having trouble connecting to the server." }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)', fontFamily: '-apple-system, sans-serif' }}>
      {/* Header */}
      <div style={{ background: 'white', borderBottom: '1px solid #e5e7eb', padding: '20px 40px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h1 style={{ margin: 0, fontSize: 24, fontWeight: 700, color: '#1f2937' }}>Skin Analysis Report</h1>
            <p style={{ margin: '4px 0 0 0', color: '#6b7280', fontSize: 14 }}>Generated on {analysis.analysisDate}</p>
          </div>
          <button style={{
            padding: '10px 24px',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            border: 'none',
            borderRadius: 8,
            fontWeight: 600,
            cursor: 'pointer',
            fontSize: 14
          }}>
            New Analysis
          </button>
        </div>
      </div>

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '40px 40px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: 32 }}>
          {/* Sidebar - Patient Summary */}
          <div>
            <div style={{ background: 'white', borderRadius: 16, padding: 24, boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
              <h3 style={{ margin: '0 0 20px 0', fontSize: 16, fontWeight: 600, color: '#1f2937' }}>Patient Summary</h3>
              
              <div style={{ marginBottom: 24 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                  <User size={16} style={{ color: '#667eea' }} />
                  <span style={{ fontSize: 13, color: '#6b7280', fontWeight: 500 }}>Skin Type</span>
                </div>
                <p style={{ margin: 0, fontSize: 18, fontWeight: 600, color: '#1f2937', paddingLeft: 24 }}>{analysis.skinType}</p>
              </div>

              <div style={{ marginBottom: 24 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                  <AlertCircle size={16} style={{ color: '#f59e0b' }} />
                  <span style={{ fontSize: 13, color: '#6b7280', fontWeight: 500 }}>Severity</span>
                </div>
                <p style={{ margin: 0, fontSize: 18, fontWeight: 600, color: '#f59e0b', paddingLeft: 24 }}>{analysis.severity}</p>
              </div>

              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                  <CheckCircle size={16} style={{ color: '#10b981' }} />
                  <span style={{ fontSize: 13, color: '#6b7280', fontWeight: 500 }}>Confidence</span>
                </div>
                <p style={{ margin: 0, fontSize: 18, fontWeight: 600, color: '#10b981', paddingLeft: 24 }}>{analysis.confidence}%</p>
              </div>

              <div style={{ marginTop: 24, paddingTop: 24, borderTop: '1px solid #e5e7eb' }}>
                <h4 style={{ margin: '0 0 12px 0', fontSize: 14, fontWeight: 600, color: '#1f2937' }}>Detected Conditions</h4>
                {analysis.conditions.map((cond, idx) => (
                  <div key={idx} style={{ padding: '8px 0', borderBottom: idx < analysis.conditions.length - 1 ? '1px solid #f3f4f6' : 'none' }}>
                    <div style={{ fontSize: 13, fontWeight: 500, color: '#1f2937' }}>{cond.name}</div>
                    <div style={{ fontSize: 12, color: '#6b7280', marginTop: 4 }}>
                      {cond.severity} • {cond.confidence}% confidence
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Main Content Area */}
          <div>
            {/* Tabs */}
            <div style={{ background: 'white', borderRadius: 16, marginBottom: 24, padding: '8px', display: 'flex', gap: 8, boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
              {tabs.map(tab => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    style={{
                      flex: 1,
                      padding: '12px 16px',
                      background: activeTab === tab.id ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : 'transparent',
                      color: activeTab === tab.id ? 'white' : '#6b7280',
                      border: 'none',
                      borderRadius: 10,
                      cursor: 'pointer',
                      fontWeight: 600,
                      fontSize: 14,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 8,
                      transition: 'all 0.2s'
                    }}
                  >
                    <Icon size={18} />
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Tab Content */}
            <div style={{ background: 'white', borderRadius: 16, padding: 32, boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
              {activeTab === 'overview' && (
                <div>
                  <h2 style={{ margin: '0 0 24px 0', fontSize: 20, fontWeight: 700, color: '#1f2937' }}>Analysis Overview</h2>
                  <div style={{ color: '#4b5563', lineHeight: 1.7, fontSize: 15 }}>
                    <p>Your skin shows signs of <strong>combination skin</strong> with active acne in the T-zone, mild dark circles under eyes, and some areas of concern. The acne appears to be hormonal and moderate in severity.</p>
                    
                    <h3 style={{ fontSize: 16, fontWeight: 600, color: '#1f2937', marginTop: 24, marginBottom: 12 }}>Key Findings:</h3>
                    <ul style={{ paddingLeft: 20, margin: 0 }}>
                      <li style={{ marginBottom: 8 }}>Combination skin type with oily T-zone</li>
                      <li style={{ marginBottom: 8 }}>Moderate acne requiring topical treatment</li>
                      <li style={{ marginBottom: 8 }}>Mild dark circles suggesting lifestyle adjustments needed</li>
                      <li style={{ marginBottom: 8 }}>Overall skin barrier function appears normal</li>
                    </ul>

                    <h3 style={{ fontSize: 16, fontWeight: 600, color: '#1f2937', marginTop: 24, marginBottom: 12 }}>Recommendations:</h3>
                    <p>Follow the prescribed skincare routine consistently for 4-6 weeks. You should see visible improvement in skin texture and reduced breakouts within this timeframe. Consult a dermatologist if no improvement is seen after 8 weeks.</p>
                  </div>
                </div>
              )}

              {activeTab === 'routine' && (
                <div>
                  <h2 style={{ margin: '0 0 24px 0', fontSize: 20, fontWeight: 700, color: '#1f2937' }}>Skincare Routine</h2>
                  
                  <div style={{ marginBottom: 32 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
                      <Sun size={20} style={{ color: '#f59e0b' }} />
                      <h3 style={{ margin: 0, fontSize: 16, fontWeight: 600, color: '#1f2937' }}>Morning Routine</h3>
                    </div>
                    {analysis.skinCareRoutine.morning.map(item => (
                      <div key={item.step} style={{ 
                        display: 'flex', 
                        gap: 16, 
                        padding: '16px',
                        background: '#f9fafb',
                        borderRadius: 12,
                        marginBottom: 12
                      }}>
                        <div style={{ 
                          width: 32, 
                          height: 32, 
                          borderRadius: '50%', 
                          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                          color: 'white',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontWeight: 600,
                          fontSize: 14,
                          flexShrink: 0
                        }}>
                          {item.step}
                        </div>
                        <div style={{ flex: 1 }}>
                          <div style={{ fontWeight: 600, color: '#1f2937', marginBottom: 4 }}>{item.action}</div>
                          <div style={{ fontSize: 14, color: '#6b7280' }}>{item.product}</div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
                      <Moon size={20} style={{ color: '#667eea' }} />
                      <h3 style={{ margin: 0, fontSize: 16, fontWeight: 600, color: '#1f2937' }}>Night Routine</h3>
                    </div>
                    {analysis.skinCareRoutine.night.map(item => (
                      <div key={item.step} style={{ 
                        display: 'flex', 
                        gap: 16, 
                        padding: '16px',
                        background: '#f9fafb',
                        borderRadius: 12,
                        marginBottom: 12
                      }}>
                        <div style={{ 
                          width: 32, 
                          height: 32, 
                          borderRadius: '50%', 
                          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                          color: 'white',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontWeight: 600,
                          fontSize: 14,
                          flexShrink: 0
                        }}>
                          {item.step}
                        </div>
                        <div style={{ flex: 1 }}>
                          <div style={{ fontWeight: 600, color: '#1f2937', marginBottom: 4 }}>{item.action}</div>
                          <div style={{ fontSize: 14, color: '#6b7280' }}>{item.product}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'diet' && (
                <div>
                  <h2 style={{ margin: '0 0 24px 0', fontSize: 20, fontWeight: 700, color: '#1f2937' }}>Dietary Recommendations</h2>
                  
                  <div style={{ marginBottom: 32 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
                      <CheckCircle size={20} style={{ color: '#10b981' }} />
                      <h3 style={{ margin: 0, fontSize: 16, fontWeight: 600, color: '#1f2937' }}>Foods to Include</h3>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
                      {analysis.dietPlan.goodFoods.map((food, idx) => (
                        <div key={idx} style={{
                          padding: '12px 16px',
                          background: '#f0fdf4',
                          border: '2px solid #86efac',
                          borderRadius: 10,
                          fontSize: 14,
                          fontWeight: 500,
                          color: '#166534',
                          textAlign: 'center'
                        }}>
                          {food}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
                      <XCircle size={20} style={{ color: '#ef4444' }} />
                      <h3 style={{ margin: 0, fontSize: 16, fontWeight: 600, color: '#1f2937' }}>Foods to Avoid</h3>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
                      {analysis.dietPlan.avoidFoods.map((food, idx) => (
                        <div key={idx} style={{
                          padding: '12px 16px',
                          background: '#fef2f2',
                          border: '2px solid #fca5a5',
                          borderRadius: 10,
                          fontSize: 14,
                          fontWeight: 500,
                          color: '#991b1b',
                          textAlign: 'center'
                        }}>
                          {food}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div style={{ marginTop: 32, padding: 20, background: '#eff6ff', borderRadius: 12, border: '2px solid #93c5fd' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                      <Droplet size={20} style={{ color: '#2563eb' }} />
                      <h4 style={{ margin: 0, fontSize: 15, fontWeight: 600, color: '#1e40af' }}>Hydration</h4>
                    </div>
                    <p style={{ margin: 0, color: '#1e40af', fontSize: 14 }}>
                      Drink 8-10 glasses of water daily. Add lemon or cucumber for extra vitamin C and detox benefits.
                    </p>
                  </div>
                </div>
              )}

              {activeTab === 'medications' && (
                <div>
                  <h2 style={{ margin: '0 0 24px 0', fontSize: 20, fontWeight: 700, color: '#1f2937' }}>Recommended Treatments</h2>
                  
                  {analysis.medications.map((med, idx) => (
                    <div key={idx} style={{
                      padding: 20,
                      background: '#f9fafb',
                      borderRadius: 12,
                      marginBottom: 16,
                      border: '2px solid #e5e7eb'
                    }}>
                      <div style={{ display: 'flex', alignItems: 'start', gap: 12 }}>
                        <Pill size={20} style={{ color: '#667eea', marginTop: 2 }} />
                        <div style={{ flex: 1 }}>
                          <h4 style={{ margin: '0 0 8px 0', fontSize: 16, fontWeight: 600, color: '#1f2937' }}>{med.name}</h4>
                          <p style={{ margin: 0, color: '#6b7280', fontSize: 14, lineHeight: 1.6 }}>{med.usage}</p>
                        </div>
                      </div>
                    </div>
                  ))}

                  <div style={{ marginTop: 24, padding: 20, background: '#fef3c7', borderRadius: 12, border: '2px solid #fcd34d' }}>
                    <h4 style={{ margin: '0 0 12px 0', fontSize: 15, fontWeight: 600, color: '#92400e' }}>Important Warnings</h4>
                    <ul style={{ margin: 0, paddingLeft: 20, color: '#92400e', fontSize: 14 }}>
                      <li style={{ marginBottom: 8 }}>Patch test all new products before applying to face</li>
                      <li style={{ marginBottom: 8 }}>Start with ONE active ingredient at a time</li>
                      <li>Consult dermatologist if no improvement in 8 weeks</li>
                    </ul>
                  </div>
                </div>
              )}
            </div>

            {/* Ask Questions Section */}
            <div style={{ 
              background: 'white', 
              borderRadius: 24, 
              padding: '24px', 
              marginTop: 24, 
              boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1), 0 8px 10px -6px rgba(0,0,0,0.1)',
              border: '1px solid #f3f4f6',
              display: 'flex',
              flexDirection: 'column',
              height: '500px'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20, paddingBottom: 15, borderBottom: '1px solid #f3f4f6' }}>
                <div style={{ 
                  width: 36, 
                  height: 36, 
                  borderRadius: '10px', 
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white'
                }}>
                  <Bot size={20} />
                </div>
                <div>
                  <h3 style={{ margin: 0, fontSize: 16, fontWeight: 700, color: '#1f2937' }}>SkinCare Assistant</h3>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                    <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#10b981' }}></div>
                    <span style={{ fontSize: 11, color: '#6b7280', fontWeight: 500 }}>Online</span>
                  </div>
                </div>
              </div>

              {/* Chat Messages */}
              <div style={{ 
                flex: 1, 
                overflowY: 'auto', 
                padding: '0 4px',
                marginBottom: 20,
                display: 'flex',
                flexDirection: 'column',
                gap: 16
              }}>
                {messages.map((msg, idx) => (
                  <div key={idx} style={{ 
                    display: 'flex', 
                    justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start',
                    alignItems: 'flex-end',
                    gap: 8
                  }}>
                    {msg.role === 'bot' && (
                      <div style={{ 
                        width: 28, 
                        height: 28, 
                        borderRadius: '8px', 
                        background: '#f3f4f6', 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'center',
                        color: '#667eea',
                        flexShrink: 0,
                        marginBottom: 4
                      }}>
                        <Bot size={16} />
                      </div>
                    )}
                    <div style={{ 
                      maxWidth: '80%', 
                      padding: '12px 16px', 
                      borderRadius: msg.role === 'user' ? '18px 18px 2px 18px' : '18px 18px 18px 2px',
                      background: msg.role === 'user' ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : '#f3f4f6',
                      color: msg.role === 'user' ? 'white' : '#374151',
                      fontSize: 14,
                      lineHeight: 1.5,
                      boxShadow: msg.role === 'user' ? '0 4px 12px rgba(102, 126, 234, 0.25)' : 'none'
                    }}>
                      {msg.text}
                    </div>
                  </div>
                ))}
                {isTyping && (
                  <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                    <div style={{ width: 28, height: 28, borderRadius: '8px', background: '#f3f4f6', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#667eea' }}>
                      <Bot size={16} />
                    </div>
                    <div style={{ background: '#f3f4f6', padding: '12px 16px', borderRadius: '18px 18px 18px 2px', display: 'flex', gap: 4 }}>
                      <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#9ca3af', animation: 'bounce 1s infinite' }}></div>
                      <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#9ca3af', animation: 'bounce 1s infinite 0.2s' }}></div>
                      <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#9ca3af', animation: 'bounce 1s infinite 0.4s' }}></div>
                    </div>
                  </div>
                )}
                <div ref={chatEndRef} />
              </div>

              {/* Input Area */}
              <div style={{ 
                display: 'flex', 
                gap: 12, 
                background: '#f9fafb', 
                padding: '8px', 
                borderRadius: '16px',
                border: '1px solid #e5e7eb'
              }}>
                <input
                  value={chatMessage}
                  onChange={(e) => setChatMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Type your question here..."
                  style={{
                    flex: 1,
                    padding: '10px 16px',
                    background: 'transparent',
                    border: 'none',
                    fontSize: 14,
                    outline: 'none',
                    color: '#1f2937'
                  }}
                />
                <button 
                  onClick={handleSendMessage}
                  disabled={!chatMessage.trim() || isTyping}
                  style={{
                    width: 42,
                    height: 42,
                    background: chatMessage.trim() ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : '#e5e7eb',
                    color: 'white',
                    border: 'none',
                    borderRadius: '12px',
                    cursor: chatMessage.trim() ? 'pointer' : 'default',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'all 0.2s',
                    boxShadow: chatMessage.trim() ? '0 4px 10px rgba(102, 126, 234, 0.3)' : 'none'
                  }}
                >
                  <Send size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
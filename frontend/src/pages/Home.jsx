import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Droplet, Upload, Sparkles, Heart, Shield, Zap, ArrowRight, Menu, X } from 'lucide-react';

export default function Home() {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const features = [
    {
      icon: <Sparkles size={32} />,
      title: "AI-Powered Analysis",
      description: "Advanced computer vision detects skin conditions with 85%+ accuracy"
    },
    {
      icon: <Heart size={32} />,
      title: "Personalized Care",
      description: "Custom routines, diet plans, and product recommendations just for you"
    },
    {
      icon: <Shield size={32} />,
      title: "Safety First",
      description: "Smart alerts when you need to consult a professional dermatologist"
    },
    {
      icon: <Zap size={32} />,
      title: "Instant Results",
      description: "Get comprehensive analysis in under 30 seconds, completely free"
    }
  ];

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Animated Background Elements */}
      <div className="animated-bg">
        <div className="circle circle-1"></div>
        <div className="circle circle-2"></div>
        <div className="circle circle-3"></div>
        <div className="circle circle-4"></div>
      </div>

      {/* Navigation Bar */}
      <nav style={{
        position: 'relative',
        zIndex: 100,
        padding: '20px 40px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        background: 'rgba(255, 255, 255, 0.1)',
        backdropFilter: 'blur(10px)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.2)'
      }}>
        {/* Logo */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          cursor: 'pointer'
        }} onClick={() => navigate('/')}>
          <div style={{
            background: 'white',
            borderRadius: '50%',
            padding: 10,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
          }}>
            <Droplet size={28} style={{ color: '#667eea' }} />
          </div>
          <span style={{
            fontSize: 24,
            fontWeight: 700,
            color: 'white',
            letterSpacing: '-0.5px'
          }}>
            Your Skin Buddy
          </span>
        </div>

        {/* Desktop Menu */}
        <div style={{
          display: 'flex',
          gap: 32,
          alignItems: 'center'
        }} className="desktop-menu">
          <a href="#features" style={{
            color: 'white',
            textDecoration: 'none',
            fontSize: 16,
            fontWeight: 500,
            transition: 'opacity 0.3s'
          }}
            onMouseOver={(e) => e.currentTarget.style.opacity = '0.8'}
            onMouseOut={(e) => e.currentTarget.style.opacity = '1'}
          >
            Features
          </a>
          <a href="#how-it-works" style={{
            color: 'white',
            textDecoration: 'none',
            fontSize: 16,
            fontWeight: 500,
            transition: 'opacity 0.3s'
          }}
            onMouseOver={(e) => e.currentTarget.style.opacity = '0.8'}
            onMouseOut={(e) => e.currentTarget.style.opacity = '1'}
          >
            How It Works
          </a>
          <a href="#about" style={{
            color: 'white',
            textDecoration: 'none',
            fontSize: 16,
            fontWeight: 500,
            transition: 'opacity 0.3s'
          }}
            onMouseOver={(e) => e.currentTarget.style.opacity = '0.8'}
            onMouseOut={(e) => e.currentTarget.style.opacity = '1'}
          >
            About
          </a>
          <button
            onClick={() => navigate('/upload')}
            style={{
              background: 'white',
              color: '#667eea',
              border: 'none',
              padding: '12px 24px',
              borderRadius: 25,
              fontSize: 16,
              fontWeight: 600,
              cursor: 'pointer',
              boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
              transition: 'transform 0.2s, box-shadow 0.2s'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 6px 16px rgba(0,0,0,0.2)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
            }}
          >
            Get Started
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="mobile-menu-btn"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          style={{
            display: 'none',
            background: 'white',
            border: 'none',
            borderRadius: 8,
            padding: 8,
            cursor: 'pointer'
          }}
        >
          {mobileMenuOpen ? <X size={24} color="#667eea" /> : <Menu size={24} color="#667eea" />}
        </button>
      </nav>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="mobile-menu" style={{
          position: 'absolute',
          top: 80,
          left: 0,
          right: 0,
          background: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(10px)',
          padding: 20,
          zIndex: 99,
          display: 'none'
        }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <a href="#features" style={{
              color: '#667eea',
              textDecoration: 'none',
              fontSize: 18,
              fontWeight: 500,
              padding: 12
            }}>Features</a>
            <a href="#how-it-works" style={{
              color: '#667eea',
              textDecoration: 'none',
              fontSize: 18,
              fontWeight: 500,
              padding: 12
            }}>How It Works</a>
            <a href="#about" style={{
              color: '#667eea',
              textDecoration: 'none',
              fontSize: 18,
              fontWeight: 500,
              padding: 12
            }}>About</a>
            <button
              onClick={() => navigate('/upload')}
              style={{
                background: '#667eea',
                color: 'white',
                border: 'none',
                padding: 16,
                borderRadius: 12,
                fontSize: 18,
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >
              Get Started
            </button>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <div style={{
        position: 'relative',
        zIndex: 10,
        maxWidth: 1200,
        margin: '0 auto',
        padding: '80px 40px',
        textAlign: 'center'
      }}>
        {/* Badge */}
        <div className="fade-in-up" style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 8,
          background: 'rgba(255, 255, 255, 0.2)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255, 255, 255, 0.3)',
          borderRadius: 20,
          padding: '8px 20px',
          marginBottom: 32,
          animation: 'fadeInUp 0.6s ease-out'
        }}>
          <Sparkles size={16} color="white" />
          <span style={{ color: 'white', fontSize: 14, fontWeight: 500 }}>
            Powered by SkinSense AI
          </span>
        </div>

        {/* Main Heading */}
        <h1 className="fade-in-up" style={{
          fontSize: 64,
          fontWeight: 800,
          color: 'white',
          marginBottom: 24,
          lineHeight: 1.2,
          textShadow: '0 2px 20px rgba(0,0,0,0.1)',
          animation: 'fadeInUp 0.8s ease-out'
        }}>
          Your Personal<br />
          <span style={{
            background: 'linear-gradient(to right, #fff, #f0f0f0)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>
            AI Skincare Expert
          </span>
        </h1>

        {/* Subtitle */}
        <p className="fade-in-up" style={{
          fontSize: 22,
          color: 'rgba(255, 255, 255, 0.95)',
          marginBottom: 48,
          maxWidth: 700,
          margin: '0 auto 48px',
          lineHeight: 1.6,
          animation: 'fadeInUp 1s ease-out'
        }}>
          Upload a selfie and get instant AI-powered skin analysis with personalized
          care routines, diet plans, and product recommendations—all in 30 seconds.
        </p>

        {/* CTA Buttons */}
        <div className="fade-in-up" style={{
          display: 'flex',
          gap: 20,
          justifyContent: 'center',
          flexWrap: 'wrap',
          animation: 'fadeInUp 1.2s ease-out'
        }}>
          <button
            onClick={() => navigate('/upload')}
            style={{
              background: 'white',
              color: '#667eea',
              border: 'none',
              padding: '18px 40px',
              borderRadius: 30,
              fontSize: 18,
              fontWeight: 700,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
              transition: 'all 0.3s'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = 'translateY(-4px)';
              e.currentTarget.style.boxShadow = '0 12px 32px rgba(0,0,0,0.2)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.15)';
            }}
          >
            <Upload size={20} />
            Upload Your Photo
            <ArrowRight size={20} />
          </button>

          <button
            onClick={() => document.getElementById('features').scrollIntoView({ behavior: 'smooth' })}
            style={{
              background: 'rgba(255, 255, 255, 0.2)',
              color: 'white',
              border: '2px solid white',
              padding: '18px 40px',
              borderRadius: 30,
              fontSize: 18,
              fontWeight: 600,
              cursor: 'pointer',
              backdropFilter: 'blur(10px)',
              transition: 'all 0.3s'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.background = 'white';
              e.currentTarget.style.color = '#667eea';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)';
              e.currentTarget.style.color = 'white';
            }}
          >
            Learn More
          </button>
        </div>

        {/* Stats */}
        <div className="fade-in-up" style={{
          display: 'flex',
          gap: 60,
          justifyContent: 'center',
          marginTop: 80,
          flexWrap: 'wrap',
          animation: 'fadeInUp 1.4s ease-out'
        }}>
          <div>
            <div style={{ fontSize: 48, fontWeight: 800, color: 'white', marginBottom: 8 }}>
              85%+
            </div>
            <div style={{ fontSize: 16, color: 'rgba(255, 255, 255, 0.9)' }}>
              Accuracy Rate
            </div>
          </div>
          <div>
            <div style={{ fontSize: 48, fontWeight: 800, color: 'white', marginBottom: 8 }}>
              30s
            </div>
            <div style={{ fontSize: 16, color: 'rgba(255, 255, 255, 0.9)' }}>
              Analysis Time
            </div>
          </div>
          <div>
            <div style={{ fontSize: 48, fontWeight: 800, color: 'white', marginBottom: 8 }}>
              100%
            </div>
            <div style={{ fontSize: 16, color: 'rgba(255, 255, 255, 0.9)' }}>
              Free Forever
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div id="features" style={{
        position: 'relative',
        zIndex: 10,
        maxWidth: 1200,
        margin: '120px auto',
        padding: '0 40px'
      }}>
        <h2 className="fade-in" style={{
          fontSize: 48,
          fontWeight: 800,
          color: 'white',
          textAlign: 'center',
          marginBottom: 60
        }}>
          Why Choose SkinSense AI?
        </h2>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: 32
        }}>
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="feature-card fade-in"
              style={{
                background: 'rgba(255, 255, 255, 0.15)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                borderRadius: 24,
                padding: 32,
                textAlign: 'center',
                transition: 'all 0.3s',
                cursor: 'pointer',
                animation: `fadeIn 0.6s ease-out ${idx * 0.1}s both`
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = 'translateY(-8px)';
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.25)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.15)';
              }}
            >
              <div style={{
                background: 'white',
                borderRadius: '50%',
                width: 80,
                height: 80,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 24px',
                color: '#667eea'
              }}>
                {feature.icon}
              </div>
              <h3 style={{
                fontSize: 22,
                fontWeight: 700,
                color: 'white',
                marginBottom: 12
              }}>
                {feature.title}
              </h3>
              <p style={{
                fontSize: 16,
                color: 'rgba(255, 255, 255, 0.9)',
                lineHeight: 1.6
              }}>
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* How It Works Section */}
      <div id="how-it-works" style={{
        position: 'relative',
        zIndex: 10,
        maxWidth: 1200,
        margin: '120px auto',
        padding: '0 40px',
        textAlign: 'center'
      }}>
        <h2 className="fade-in" style={{
          fontSize: 48,
          fontWeight: 800,
          color: 'white',
          marginBottom: 60
        }}>
          How It Works
        </h2>

        <div style={{
          display: 'flex',
          gap: 40,
          justifyContent: 'center',
          flexWrap: 'wrap'
        }}>
          {[
            { step: "1", title: "Upload Photo", desc: "Take a clear selfie or upload an existing photo" },
            { step: "2", title: "AI Analysis", desc: "Our AI analyzes your skin in seconds" },
            { step: "3", title: "Get Results", desc: "Receive personalized care plan & chat with AI" }
          ].map((item, idx) => (
            <div key={idx} className="fade-in" style={{
              flex: '1 1 250px',
              maxWidth: 300,
              animation: `fadeIn 0.6s ease-out ${idx * 0.2}s both`
            }}>
              <div style={{
                width: 80,
                height: 80,
                borderRadius: '50%',
                background: 'white',
                color: '#667eea',
                fontSize: 36,
                fontWeight: 800,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 24px',
                boxShadow: '0 8px 24px rgba(0,0,0,0.15)'
              }}>
                {item.step}
              </div>
              <h3 style={{
                fontSize: 24,
                fontWeight: 700,
                color: 'white',
                marginBottom: 12
              }}>
                {item.title}
              </h3>
              <p style={{
                fontSize: 16,
                color: 'rgba(255, 255, 255, 0.9)',
                lineHeight: 1.6
              }}>
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Footer CTA */}
      <div style={{
        position: 'relative',
        zIndex: 10,
        textAlign: 'center',
        padding: '80px 40px 60px',
        marginTop: 80
      }}>
        <h2 className="fade-in" style={{
          fontSize: 42,
          fontWeight: 800,
          color: 'white',
          marginBottom: 24
        }}>
          Ready to Transform Your Skin?
        </h2>
        <p style={{
          fontSize: 20,
          color: 'rgba(255, 255, 255, 0.95)',
          marginBottom: 40
        }}>
          Join thousands of users getting personalized skincare advice
        </p>
        <button
          onClick={() => navigate('/upload')}
          style={{
            background: 'white',
            color: '#667eea',
            border: 'none',
            padding: '20px 50px',
            borderRadius: 30,
            fontSize: 20,
            fontWeight: 700,
            cursor: 'pointer',
            boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
            transition: 'all 0.3s'
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.transform = 'translateY(-4px) scale(1.05)';
            e.currentTarget.style.boxShadow = '0 12px 32px rgba(0,0,0,0.2)';
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.transform = 'translateY(0) scale(1)';
            e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.15)';
          }}
        >
          Start Your Free Analysis →
        </button>
      </div>

      {/* CSS Animations */}
      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }

        .animated-bg {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          overflow: hidden;
          z-index: 0;
        }

        .circle {
          position: absolute;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.1);
          animation: float 6s ease-in-out infinite;
        }

        .circle-1 {
          width: 300px;
          height: 300px;
          top: 10%;
          left: 10%;
          animation-delay: 0s;
        }

        .circle-2 {
          width: 200px;
          height: 200px;
          top: 60%;
          right: 15%;
          animation-delay: 1s;
        }

        .circle-3 {
          width: 150px;
          height: 150px;
          bottom: 20%;
          left: 20%;
          animation-delay: 2s;
        }

        .circle-4 {
          width: 250px;
          height: 250px;
          top: 30%;
          right: 25%;
          animation-delay: 1.5s;
        }

        @media (max-width: 768px) {
          .desktop-menu {
            display: none !important;
          }

          .mobile-menu-btn {
            display: block !important;
          }

          .mobile-menu {
            display: block !important;
          }

          h1 {
            font-size: 42px !important;
          }

          .fade-in-up p {
            font-size: 18px !important;
          }
        }

        * {
          scroll-behavior: smooth;
        }
      `}</style>
    </div>
  );
}
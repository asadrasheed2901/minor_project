import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Upload, Camera, Image, Loader2, CheckCircle, AlertCircle, ArrowLeft, Sparkles } from 'lucide-react';

export default function UploadPhoto() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [dragActive, setDragActive] = useState(false);
  const navigate = useNavigate();

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    processFile(selectedFile);
  };

  const processFile = (selectedFile) => {
    if (!selectedFile) return;

    if (!selectedFile.type.startsWith('image/')) {
      setError('Please upload a valid image file (JPG, PNG, WEBP)');
      return;
    }

    if (selectedFile.size > 5 * 1024 * 1024) {
      setError('Image size should be less than 5MB');
      return;
    }

    setFile(selectedFile);
    setPreview(URL.createObjectURL(selectedFile));
    setError('');
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleAnalyze = async () => {
    if (!file) {
      setError('Please select an image first.');
      return;
    }

    const formData = new FormData();
    formData.append('image', file);

    try {
      setLoading(true);
      setError('');
      
      const res = await axios.post('http://localhost:5000/api/analyze', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      localStorage.setItem('skinsense_result', JSON.stringify(res.data));
      navigate('/results');
    } catch (err) {
      console.error(err);
      setError('Error analyzing image. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Animated Background */}
      <div className="animated-bg">
        <div className="circle circle-1"></div>
        <div className="circle circle-2"></div>
        <div className="circle circle-3"></div>
      </div>

      {/* Back Button */}
      <button
        onClick={() => navigate('/')}
        style={{
          position: 'absolute',
          top: 32,
          left: 32,
          background: 'rgba(255, 255, 255, 0.2)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255, 255, 255, 0.3)',
          borderRadius: 12,
          padding: '12px 20px',
          color: 'white',
          fontSize: 16,
          fontWeight: 600,
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          transition: 'all 0.3s',
          zIndex: 100
        }}
        onMouseOver={(e) => {
          e.currentTarget.style.background = 'rgba(255, 255, 255, 0.3)';
        }}
        onMouseOut={(e) => {
          e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)';
        }}
      >
        <ArrowLeft size={20} />
        Back to Home
      </button>

      {/* Main Content */}
      <div style={{
        position: 'relative',
        zIndex: 10,
        maxWidth: 900,
        margin: '0 auto',
        padding: '120px 40px 60px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center'
      }}>
        {/* Header */}
        <div className="fade-in-up" style={{
          textAlign: 'center',
          marginBottom: 48,
          animation: 'fadeInUp 0.6s ease-out'
        }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            background: 'rgba(255, 255, 255, 0.2)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255, 255, 255, 0.3)',
            borderRadius: 20,
            padding: '8px 20px',
            marginBottom: 24
          }}>
            <Sparkles size={16} color="white" />
            <span style={{ color: 'white', fontSize: 14, fontWeight: 500 }}>
              Step 1 of 2
            </span>
          </div>

          <h1 style={{
            fontSize: 48,
            fontWeight: 800,
            color: 'white',
            marginBottom: 16,
            textShadow: '0 2px 20px rgba(0,0,0,0.1)'
          }}>
            Upload Your Photo
          </h1>
                  <p style={{
                    fontSize: 20,
                    color: 'rgba(255, 255, 255, 0.95)',
                    maxWidth: 600,
                    margin: '0 auto'
                  }}>
                    Take a clear, well-lit selfie for best results. Make sure your face is visible and remove any obstructions.
                  </p>
              </div>
      
              {/* Upload Area */}
              <form
                onDragEnter={handleDrag}
                onSubmit={e => e.preventDefault()}
                style={{
                  width: 400,
                  maxWidth: '90vw',
                  background: 'rgba(255,255,255,0.15)',
                  border: dragActive ? '2px solid #fff' : '2px dashed #fff',
                  borderRadius: 24,
                  padding: 40,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  boxShadow: '0 8px 32px rgba(0,0,0,0.15)',
                  marginBottom: 32,
                  position: 'relative',
                  transition: 'border 0.2s'
                }}
                onDrop={handleDrop}
                onDragOver={handleDrag}
                onDragLeave={handleDrag}
              >
                {!preview ? (
                  <>
                    <Upload size={48} color="#fff" style={{ marginBottom: 16 }} />
                    <p style={{ color: '#fff', fontSize: 18, marginBottom: 16 }}>
                      Drag & drop your photo here, or
                    </p>
                    <label
                      htmlFor="file-upload"
                      style={{
                        background: '#fff',
                        color: '#764ba2',
                        fontWeight: 700,
                        padding: '10px 28px',
                        borderRadius: 8,
                        cursor: 'pointer',
                        fontSize: 16,
                        boxShadow: '0 2px 8px rgba(0,0,0,0.08)'
                      }}
                    >
                      <Camera size={18} style={{ marginRight: 8, verticalAlign: 'middle' }} />
                      Choose Photo
                      <input
                        id="file-upload"
                        type="file"
                        accept="image/*"
                        style={{ display: 'none' }}
                        onChange={handleFileChange}
                      />
                    </label>
                    <p style={{ color: '#fff', fontSize: 13, marginTop: 12, opacity: 0.8 }}>
                      JPG, PNG, or WEBP. Max 5MB.
                    </p>
                  </>
                ) : (
                  <div style={{ textAlign: 'center' }}>
                    <Image
                      src={preview}
                      alt="Preview"
                      style={{
                        width: 180,
                        height: 180,
                        objectFit: 'cover',
                        borderRadius: 16,
                        boxShadow: '0 4px 24px rgba(0,0,0,0.12)',
                        marginBottom: 16,
                        border: '3px solid #fff'
                      }}
                    />
                    <div style={{ marginBottom: 16 }}>
                      <button
                        type="button"
                        onClick={() => {
                          setFile(null);
                          setPreview(null);
                        }}
                        style={{
                          background: 'rgba(255,255,255,0.2)',
                          color: '#fff',
                          border: 'none',
                          borderRadius: 8,
                          padding: '8px 18px',
                          fontWeight: 600,
                          cursor: 'pointer',
                          marginRight: 8
                        }}
                      >
                        Change Photo
                      </button>
                    </div>
                  </div>
                )}
      
                {error && (
                  <div style={{
                    marginTop: 16,
                    color: '#fff',
                    background: 'rgba(255,0,0,0.15)',
                    borderRadius: 8,
                    padding: '10px 18px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8
                  }}>
                    <AlertCircle size={18} />
                    {error}
                  </div>
                )}
              </form>
      
              {/* Analyze Button */}
              <button
                onClick={handleAnalyze}
                disabled={loading || !file}
                style={{
                  background: loading ? 'rgba(255,255,255,0.5)' : '#fff',
                  color: '#764ba2',
                  fontWeight: 800,
                  fontSize: 20,
                  border: 'none',
                  borderRadius: 12,
                  padding: '16px 48px',
                  marginTop: 8,
                  boxShadow: '0 2px 12px rgba(0,0,0,0.10)',
                  cursor: loading || !file ? 'not-allowed' : 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  transition: 'background 0.2s'
                }}
              >
                {loading ? (
                  <>
                    <Loader2 size={22} className="spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <CheckCircle size={22} />
                    Analyze My Skin
                  </>
                )}
              </button>
            </div>
          </div>
        );
      }
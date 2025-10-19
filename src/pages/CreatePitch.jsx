// src/pages/CreatePitch.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { collection, addDoc, auth, db } from '../config/firebase';
import { message } from 'antd';
import { generatePitchContent } from '../services/geminiService';
import { FaLightbulb, FaSeedling, FaMagic } from 'react-icons/fa';

const CreatePitch = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    industry: '',
    tone: 'professional'
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const industries = [
    'Technology', 'Healthcare', 'Education', 'Finance', 
    'E-commerce', 'Real Estate', 'Food & Beverage', 'Other'
  ];

  const tones = [
    { value: 'professional', label: 'Professional', icon: '💼' },
    { value: 'casual', label: 'Casual', icon: '😊' },
    { value: 'innovative', label: 'Innovative', icon: '🚀' },
    { value: 'fun', label: 'Fun & Creative', icon: '🎨' }
  ];

  const handleSubmit = async (e) => {
  e.preventDefault();
  
  if (!formData.title || !formData.description || !formData.industry) {
    message.error('Please fill all required fields');
    return;
  }

  setLoading(true);

  try {
    console.log('Starting pitch generation with:', formData);
    const pitchContent = await generatePitchContent(formData);
    console.log('Received pitch content:', pitchContent);
    
    const docRef = await addDoc(collection(db, 'pitches'), {
      userId: auth.currentUser.uid,
      idea: formData,
      pitch: pitchContent,
      createdAt: new Date(),
      status: 'generated'
    });

    message.success('Pitch generated successfully!');
    navigate(`/pitch/${docRef.id}`);
  } catch (error) {
    console.error('Error in handleSubmit:', error);
    message.error('Error generating pitch. Please try again.');
  } finally {
    setLoading(false);
  }
};
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-emerald-50 py-8">
      <div className="max-w-2xl mx-auto p-6">
        {/* Card Container */}
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-amber-200 transform hover:shadow-2xl transition-all duration-300">
          
          {/* Header with Earthy Gradient */}
          <div className="bg-gradient-to-r from-amber-500 to-emerald-600 p-8 text-white text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full opacity-10">
              <div className="absolute top-4 left-10 text-5xl">💡</div>
              <div className="absolute bottom-6 right-12 text-4xl">🌱</div>
              <div className="absolute top-12 right-16 text-3xl">✨</div>
            </div>
            <div className="relative z-10">
              <div className="w-20 h-20 mx-auto mb-4 bg-white rounded-full flex items-center justify-center shadow-lg">
                <FaLightbulb className="text-amber-600 text-3xl" />
              </div>
              <h1 className="text-4xl font-bold mb-3">Craft Your Pitch</h1>
              <p className="opacity-95 text-amber-100 font-medium">Grow your idea into a compelling story with AI</p>
            </div>
          </div>

          {/* Form Section */}
          <div className="p-8 bg-white">
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Startup Idea Title */}
              <div className="relative group">
                <label className="block text-sm font-semibold text-amber-700 mb-3">
                  Startup Idea Title *
                </label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  className="w-full px-4 py-4 border-2 border-amber-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all duration-200 bg-amber-50/50 placeholder-amber-400/70 font-medium"
                  placeholder="e.g., AI-powered mentor platform"
                  required
                />
                <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-amber-500 to-emerald-600 transition-all duration-300 group-focus-within:w-full"></div>
              </div>

              {/* Detailed Description */}
              <div className="relative group">
                <label className="block text-sm font-semibold text-amber-700 mb-3">
                  Detailed Description *
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows="4"
                  className="w-full px-4 py-4 border-2 border-amber-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all duration-200 bg-amber-50/50 placeholder-amber-400/70 font-medium resize-none"
                  placeholder="Describe your startup idea in detail... What problem does it solve? Who is it for?"
                  required
                />
                <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-amber-500 to-emerald-600 transition-all duration-300 group-focus-within:w-full"></div>
              </div>

              {/* Industry */}
              <div className="relative group">
                <label className="block text-sm font-semibold text-amber-700 mb-3">
                  Industry *
                </label>
                <select
                  name="industry"
                  value={formData.industry}
                  onChange={handleChange}
                  className="w-full px-4 py-4 border-2 border-amber-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all duration-200 bg-amber-50/50 font-medium appearance-none cursor-pointer"
                  required
                >
                  <option value="" className="text-amber-400">Choose your industry</option>
                  {industries.map(industry => (
                    <option key={industry} value={industry} className="text-amber-700">
                      {industry}
                    </option>
                  ))}
                </select>
                <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-amber-500 to-emerald-600 transition-all duration-300 group-focus-within:w-full"></div>
                <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-amber-500 pointer-events-none">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>

              {/* Tone */}
              <div>
                <label className="block text-sm font-semibold text-amber-700 mb-3">
                  Communication Style
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {tones.map(tone => (
                    <label 
                      key={tone.value} 
                      className={`flex items-center p-4 border-2 rounded-xl cursor-pointer transition-all duration-200 group ${
                        formData.tone === tone.value 
                          ? 'border-amber-500 bg-amber-50 shadow-lg transform scale-105' 
                          : 'border-amber-200 hover:border-amber-300 hover:bg-amber-50/50'
                      }`}
                    >
                      <input
                        type="radio"
                        name="tone"
                        value={tone.value}
                        checked={formData.tone === tone.value}
                        onChange={handleChange}
                        className="mr-3 w-4 h-4 text-amber-600 focus:ring-amber-500 cursor-pointer"
                      />
                      <span className="text-lg mr-2">{tone.icon}</span>
                      <span className="font-medium text-amber-700 group-hover:text-amber-800">
                        {tone.label}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className={`w-full bg-gradient-to-r from-amber-500 to-emerald-600 text-white py-4 rounded-xl font-bold hover:from-amber-600 hover:to-emerald-700 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-2xl relative overflow-hidden group ${
                  loading ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                <span className="relative z-10 flex items-center justify-center">
                  {loading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-3"></div>
                      Growing Your Pitch...
                    </>
                  ) : (
                    <>
                      <FaMagic className="mr-3 text-lg" />
                      Cultivate with AI
                    </>
                  )}
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-amber-600 to-emerald-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </button>
            </form>

            {/* Help Text */}
            <div className="mt-6 p-4 bg-amber-50 rounded-xl border border-amber-200">
              <div className="flex items-start space-x-3">
                <FaSeedling className="text-amber-600 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-sm text-amber-700 font-medium">
                    💡 <strong>Pro Tip:</strong> Be specific about your target audience and the problem you're solving. 
                    The more details you provide, the better your AI-generated pitch will be!
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="text-center mt-8">
          <div className="flex justify-center space-x-3 text-amber-400">
            <FaLightbulb className="animate-pulse" />
            <FaSeedling className="animate-bounce" />
            <FaMagic className="animate-pulse delay-75" />
          </div>
          <p className="text-amber-600 text-sm mt-2 font-medium">Watch your idea blossom into a compelling story</p>
        </div>
      </div>
    </div>
  );
};

export default CreatePitch;
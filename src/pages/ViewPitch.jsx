// src/pages/ViewPitch.js
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { doc, getDoc, db } from '../config/firebase';
import { message } from 'antd';
import { FaLeaf, FaSeedling, FaArrowLeft, FaLightbulb, FaUsers, FaRocket, FaChartLine, FaQuoteLeft } from 'react-icons/fa';

const ViewPitch = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [pitch, setPitch] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPitch = async () => {
      try {
        const docRef = doc(db, 'pitches', id);
        const docSnap = await getDoc(docRef);
        
        if (docSnap.exists()) {
          setPitch({ id: docSnap.id, ...docSnap.data() });
        } else {
          message.error('Pitch not found');
          navigate('/dashboard');
        }
      } catch (error) {
        message.error('Error loading pitch');
        navigate('/dashboard');
      } finally {
        setLoading(false);
      }
    };

    fetchPitch();
  }, [id, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-amber-50 to-emerald-50">
        <div className="text-center">
          <div className="flex justify-center space-x-3 text-amber-400 mb-4">
            <FaLeaf className="animate-pulse text-4xl" />
            <FaSeedling className="animate-bounce text-4xl" />
            <FaLeaf className="animate-pulse text-4xl" />
          </div>
          <div className="text-xl text-amber-700 font-semibold">Cultivating your pitch...</div>
        </div>
      </div>
    );
  }

  if (!pitch) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-amber-50 to-emerald-50">
        <div className="text-center">
          <FaSeedling className="text-amber-400 text-6xl mx-auto mb-4" />
          <div className="text-xl text-amber-600 font-semibold">Pitch not found in our garden</div>
          <button
            onClick={() => navigate('/dashboard')}
            className="mt-4 bg-gradient-to-r from-amber-500 to-emerald-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-amber-600 hover:to-emerald-700 transform hover:scale-105 transition-all duration-200"
          >
            Return to Garden
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-emerald-50 py-8">
      <div className="max-w-4xl mx-auto p-6">
        {/* Main Card Container */}
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-amber-200">
          
          {/* Header */}
          <div className="bg-gradient-to-r from-amber-500 to-emerald-600 p-8 text-white relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full opacity-10">
              <div className="absolute top-4 left-10 text-5xl">💡</div>
              <div className="absolute bottom-6 right-12 text-4xl">🌱</div>
              <div className="absolute top-12 right-16 text-3xl">✨</div>
            </div>
            <div className="relative z-10">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <h1 className="text-4xl font-bold mb-3">{pitch.pitch.startup_name}</h1>
                  <div className="flex items-center space-x-3 text-amber-100 mb-4">
                    <FaQuoteLeft className="text-lg" />
                    <p className="text-xl italic">"{pitch.pitch.tagline}"</p>
                  </div>
                  <div className="flex items-center space-x-4">
                    <span className="bg-white bg-opacity-20 px-4 py-2 rounded-full font-semibold backdrop-blur-sm">
                      🌿 {pitch.idea.industry}
                    </span>
                    <span className="bg-white bg-opacity-20 px-4 py-2 rounded-full font-semibold backdrop-blur-sm">
                      🎨 {pitch.idea.tone}
                    </span>
                    <span className="bg-white bg-opacity-20 px-4 py-2 rounded-full font-semibold backdrop-blur-sm">
                      📅 {new Date(pitch.createdAt?.toDate()).toLocaleDateString()}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => navigate('/dashboard')}
                  className="bg-white text-amber-600 px-6 py-3 rounded-xl font-semibold hover:bg-amber-50 transform hover:scale-105 transition-all duration-200 shadow-lg flex items-center space-x-2"
                >
                  <FaArrowLeft />
                  <span>Back to Garden</span>
                </button>
              </div>
            </div>
          </div>

          {/* Pitch Content */}
          <div className="p-8 space-y-8">
            {/* Elevator Pitch */}
            <div className="relative group">
              <div className="flex items-center space-x-3 mb-4">
                <FaRocket className="text-amber-500 text-2xl" />
                <h2 className="text-2xl font-bold text-amber-700">Elevator Pitch</h2>
              </div>
              <div className="bg-amber-50 p-6 rounded-xl border-2 border-amber-200 group-hover:border-amber-300 transition-all duration-200">
                <p className="text-amber-800 text-lg leading-relaxed font-medium">
                  {pitch.pitch.elevator_pitch}
                </p>
              </div>
            </div>

            {/* Problem & Solution Grid */}
            <div className="grid md:grid-cols-2 gap-6">
              {/* Problem Statement */}
              <div className="relative group">
                <div className="flex items-center space-x-3 mb-4">
                  <FaLightbulb className="text-red-400 text-2xl" />
                  <h2 className="text-2xl font-bold text-amber-700">The Challenge</h2>
                </div>
                <div className="bg-red-50 p-6 rounded-xl border-2 border-red-200 group-hover:border-red-300 transition-all duration-200 h-full">
                  <p className="text-amber-800 leading-relaxed">
                    {pitch.pitch.problem_statement}
                  </p>
                </div>
              </div>

              {/* Solution */}
              <div className="relative group">
                <div className="flex items-center space-x-3 mb-4">
                  <FaSeedling className="text-emerald-500 text-2xl" />
                  <h2 className="text-2xl font-bold text-amber-700">Our Solution</h2>
                </div>
                <div className="bg-emerald-50 p-6 rounded-xl border-2 border-emerald-200 group-hover:border-emerald-300 transition-all duration-200 h-full">
                  <p className="text-amber-800 leading-relaxed">
                    {pitch.pitch.solution}
                  </p>
                </div>
              </div>
            </div>

            {/* Target Audience */}
            <div className="relative group">
              <div className="flex items-center space-x-3 mb-4">
                <FaUsers className="text-amber-500 text-2xl" />
                <h2 className="text-2xl font-bold text-amber-700">Target Audience</h2>
              </div>
              <div className="bg-amber-50 p-6 rounded-xl border-2 border-amber-200 group-hover:border-amber-300 transition-all duration-200">
                <p className="text-amber-800 leading-relaxed">
                  {pitch.pitch.target_audience}
                </p>
              </div>
            </div>

            {/* Value Proposition */}
            <div className="relative group">
              <div className="flex items-center space-x-3 mb-4">
                <FaChartLine className="text-emerald-500 text-2xl" />
                <h2 className="text-2xl font-bold text-amber-700">Value Proposition</h2>
              </div>
              <div className="bg-emerald-50 p-6 rounded-xl border-2 border-emerald-200 group-hover:border-emerald-300 transition-all duration-200">
                <p className="text-amber-800 leading-relaxed">
                  {pitch.pitch.value_proposition}
                </p>
              </div>
            </div>

            {/* Landing Page Copy */}
            <div className="relative group">
              <div className="flex items-center space-x-3 mb-4">
                <FaQuoteLeft className="text-amber-500 text-2xl" />
                <h2 className="text-2xl font-bold text-amber-700">Landing Page Copy</h2>
              </div>
              <div className="bg-gradient-to-r from-amber-50 to-emerald-50 p-8 rounded-xl border-2 border-amber-200 group-hover:border-amber-300 transition-all duration-200 text-center">
                <p className="text-amber-800 text-xl leading-relaxed italic font-medium">
                  "{pitch.pitch.landing_copy}"
                </p>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="border-t border-amber-200 bg-amber-50 p-6">
            <div className="flex items-center justify-center space-x-4 text-amber-600">
              <FaLeaf className="text-emerald-500" />
              <span className="font-semibold">Crafted with AI • Ready to Grow</span>
              <FaLeaf className="text-emerald-500" />
            </div>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="text-center mt-8">
          <div className="flex justify-center space-x-4 text-amber-400">
            <FaSeedling className="animate-bounce" />
            <FaLightbulb className="animate-pulse" />
            <FaRocket className="animate-bounce delay-75" />
          </div>
          <p className="text-amber-600 text-sm mt-2 font-medium">Your idea has blossomed into a compelling pitch!</p>
        </div>
      </div>
    </div>
  );
};

export default ViewPitch;
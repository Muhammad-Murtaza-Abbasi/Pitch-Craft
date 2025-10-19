// src/pages/Dashboard.js
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { collection, query, where, onSnapshot, db, auth } from '../config/firebase';
import { message } from 'antd';
import { FaPlus, FaSignOutAlt, FaSeedling, FaLeaf, FaRegLightbulb, FaHistory } from 'react-icons/fa';

const Dashboard = () => {
  const [pitches, setPitches] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (!auth.currentUser) {
      navigate('/login');
      return;
    }

    const q = query(
      collection(db, 'pitches'),
      where('userId', '==', auth.currentUser.uid)
    );

    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const pitchesData = [];
      querySnapshot.forEach((doc) => {
        pitchesData.push({ id: doc.id, ...doc.data() });
      });
      
      // Sort by creation date, newest first
      pitchesData.sort((a, b) => b.createdAt?.toDate() - a.createdAt?.toDate());
      
      setPitches(pitchesData);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [navigate]);

  const handleLogout = async () => {
    try {
      await auth.signOut();
      message.success('Logged out successfully!');
      navigate('/login');
    } catch (error) {
      message.error('Failed to log out');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-amber-50 to-emerald-50">
        <div className="text-center">
          <div className="flex justify-center space-x-3 text-amber-400 mb-4">
            <FaSeedling className="animate-pulse text-4xl" />
            <FaLeaf className="animate-bounce text-4xl" />
            <FaSeedling className="animate-pulse text-4xl" />
          </div>
          <div className="text-xl text-amber-700 font-semibold">Tending to your garden...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-emerald-50 py-8">
      <div className="max-w-6xl mx-auto p-6">
        {/* Main Dashboard Card */}
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-amber-200">
          
          {/* Header */}
          <div className="bg-gradient-to-r from-amber-500 to-emerald-600 p-8 text-white">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-4xl font-bold mb-3">Your Pitch Garden</h1>
                <p className="text-amber-100 text-lg">Watch your ideas grow and blossom</p>
              </div>
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => navigate('/create-pitch')}
                  className="bg-white text-amber-600 px-6 py-3 rounded-xl font-bold hover:bg-amber-50 transform hover:scale-105 transition-all duration-200 shadow-lg flex items-center space-x-2"
                >
                  <FaPlus />
                  <span>Plant New Idea</span>
                </button>
                <button
                  onClick={handleLogout}
                  className="bg-amber-700 text-white px-6 py-3 rounded-xl font-bold hover:bg-amber-800 transform hover:scale-105 transition-all duration-200 shadow-lg flex items-center space-x-2"
                >
                  <FaSignOutAlt />
                  <span>Leave Garden</span>
                </button>
              </div>
            </div>
          </div>

          {/* Dashboard Content */}
          <div className="p-8">
            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <div className="bg-amber-50 p-6 rounded-xl border-2 border-amber-200 text-center">
                <FaRegLightbulb className="text-amber-500 text-3xl mx-auto mb-3" />
                <div className="text-2xl font-bold text-amber-700">{pitches.length}</div>
                <div className="text-amber-600 font-medium">Seeds Planted</div>
              </div>
              <div className="bg-emerald-50 p-6 rounded-xl border-2 border-emerald-200 text-center">
                <FaSeedling className="text-emerald-500 text-3xl mx-auto mb-3" />
                <div className="text-2xl font-bold text-emerald-700">{pitches.filter(p => p.status === 'generated').length}</div>
                <div className="text-emerald-600 font-medium">Growing Strong</div>
              </div>
              <div className="bg-amber-50 p-6 rounded-xl border-2 border-amber-200 text-center">
                <FaHistory className="text-amber-500 text-3xl mx-auto mb-3" />
                <div className="text-2xl font-bold text-amber-700">
                  {pitches.length > 0 ? new Date(pitches[0].createdAt?.toDate()).toLocaleDateString() : '--'}
                </div>
                <div className="text-amber-600 font-medium">Latest Growth</div>
              </div>
              <div className="bg-emerald-50 p-6 rounded-xl border-2 border-emerald-200 text-center">
                <FaLeaf className="text-emerald-500 text-3xl mx-auto mb-3" />
                <div className="text-2xl font-bold text-emerald-700">{new Date().getFullYear()}</div>
                <div className="text-emerald-600 font-medium">Harvest Year</div>
              </div>
            </div>

            {pitches.length === 0 ? (
              <div className="text-center py-12 bg-amber-50 rounded-2xl border-2 border-amber-200">
                <FaSeedling className="text-amber-400 text-6xl mx-auto mb-4" />
                <h2 className="text-2xl text-amber-700 font-bold mb-3">Your Garden Awaits</h2>
                <p className="text-amber-600 mb-6 text-lg">Plant your first idea seed and watch it grow into a compelling pitch</p>
                <button
                  onClick={() => navigate('/create-pitch')}
                  className="bg-gradient-to-r from-amber-500 to-emerald-600 text-white px-8 py-4 rounded-xl font-bold hover:from-amber-600 hover:to-emerald-700 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-2xl"
                >
                  <FaPlus className="inline mr-2" />
                  Plant Your First Idea
                </button>
              </div>
            ) : (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-amber-700 flex items-center">
                    <FaLeaf className="mr-3 text-emerald-500" />
                    Your Growing Pitches
                  </h2>
                  <span className="text-amber-600 font-medium">
                    {pitches.length} {pitches.length === 1 ? 'idea' : 'ideas'} growing
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {pitches.map((pitch) => (
                    <div
                      key={pitch.id}
                      className="bg-gradient-to-br from-amber-50 to-emerald-50 rounded-2xl shadow-lg p-6 hover:shadow-2xl transition-all duration-300 cursor-pointer border-2 border-amber-200 hover:border-amber-300 transform hover:scale-105 group"
                      onClick={() => navigate(`/pitch/${pitch.id}`)}
                    >
                      <div className="flex justify-between items-start mb-4">
                        <h3 className="text-xl font-bold text-amber-800 group-hover:text-amber-900 transition-colors line-clamp-2">
                          {pitch.idea.title}
                        </h3>
                        <FaSeedling className="text-emerald-500 text-lg flex-shrink-0 ml-2 transform group-hover:scale-110 transition-transform" />
                      </div>
                      
                      <p className="text-emerald-600 font-semibold mb-3 text-lg">
                        {pitch.pitch.startup_name}
                      </p>
                      
                      <p className="text-amber-700 text-sm mb-4 italic border-l-4 border-amber-300 pl-3">
                        "{pitch.pitch.tagline}"
                      </p>
                      
                      <p className="text-amber-700 mb-4 text-sm line-clamp-3 leading-relaxed">
                        {pitch.pitch.elevator_pitch}
                      </p>
                      
                      <div className="flex justify-between items-center text-xs">
                        <span className="bg-amber-200 text-amber-800 px-3 py-1 rounded-full font-semibold">
                          🌿 {pitch.idea.industry}
                        </span>
                        <span className="text-amber-600 font-medium">
                          {pitch.createdAt?.toDate().toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="border-t border-amber-200 bg-amber-50 p-6">
            <div className="flex items-center justify-between text-sm text-amber-600">
              <div className="flex items-center space-x-2">
                <FaLeaf className="text-emerald-500" />
                <span>Keep nurturing your ideas • They're growing beautifully</span>
              </div>
              <div className="text-amber-500">
                {pitches.length} seeds planted • Keep growing 🌱
              </div>
            </div>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="text-center mt-8">
          <div className="flex justify-center space-x-4 text-amber-400">
            <FaRegLightbulb className="animate-pulse" />
            <FaSeedling className="animate-bounce" />
            <FaLeaf className="animate-pulse delay-75" />
          </div>
          <p className="text-amber-600 text-sm mt-2 font-medium">Every great oak was once a little nut that held its ground</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
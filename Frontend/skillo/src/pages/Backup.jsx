import React, { useState } from 'react';
import { Layers } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function LayersLanding() {
  const [selectedOption, setSelectedOption] = useState('hire');
  const navigate = useNavigate(); 
  return (
<div className="min-h-screen w-screen bg-gradient-to-br from-purple-400 via-purple-300 to-blue-300 flex items-center justify-center px-6">
  <div className="w-full max-w-6xl rounded-3xl shadow-2xl overflow-hidden backdrop-blur-2xl bg-white/20 border border-white/30">
    <div className="grid grid-cols-1 lg:grid-cols-2">

      {/* Left Section – Keep as is */}
      <div className="p-12 flex flex-col items-center justify-center text-white bg-purple-700/30 backdrop-blur-xl">
        <div className="max-w-md text-center">
          <blockquote className="text-xl md:text-2xl font-medium mb-8 leading-relaxed text-white/90">
            “Resumes don’t show real skills.  
            Skillo helps recruiters identify skill-ready interns
            through practical, task-based screening.”
          </blockquote>

          <div className="flex flex-col items-center">
            <div className="w-16 h-16 bg-white/20 rounded-full mb-4 flex items-center justify-center">
              🎓
            </div>
            <div className="font-semibold">Internship Hiring Problem</div>
          </div>
        </div>
      </div>

{/* Right Section – Interactive & Catchy */}
      <div className="p-10 lg:p-14 flex flex-col justify-center bg-gradient-to-br from-white/20 to-purple-100/30 backdrop-blur-xl relative overflow-hidden">
        
        {/* Floating decorative elements */}
        <div className="absolute top-0 right-0 w-20 h-20 lg:w-28 lg:h-28 bg-purple-400/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-28 h-28 lg:w-36 lg:h-36 bg-blue-400/20 rounded-full blur-3xl"></div>

        {/* Brand */}
        <div className="flex items-center gap-2.5 mb-4 relative z-10">
          <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-lg">
            S
          </div>
          <span className="text-2xl font-bold text-gray-900">Skillo</span>
        </div>

        {/* Hook with emphasis */}
        <h2 className="text-3xl lg:text-4xl font-black text-gray-900 leading-tight mb-2 relative z-10">
          Hire interns by <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600">skills</span>, not resumes.
        </h2>

        {/* Animated feature cards */}
        <div className="space-y-2.5 mb-5 relative z-10">
          {[
            { icon: '✅', text: 'Task-based screening', color: 'from-green-400 to-emerald-500' },
            { icon: '⏱️', text: 'Time-limited evaluations', color: 'from-orange-400 to-red-500' },
            { icon: '🎯', text: 'Accurate shortlisting', color: 'from-purple-400 to-pink-500' }
          ].map((item, idx) => (
            <div 
              key={idx}
              className="flex items-center gap-3 p-3.5 rounded-xl bg-white/60 backdrop-blur-sm border border-white/40 shadow-md hover:shadow-xl hover:scale-105 transition-all duration-300 cursor-pointer group"
            >
              <div className={`w-9 h-9 rounded-lg bg-gradient-to-br ${item.color} flex items-center justify-center text-lg group-hover:rotate-12 transition-transform`}>
                {item.icon}
              </div>
              <span className="font-semibold text-gray-800 text-sm lg:text-base">{item.text}</span>
            </div>
          ))}
        </div>

        {/* CTA Button - Interactive */}
        <button className="relative z-10 w-full p-5 rounded-2xl bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold text-base lg:text-lg shadow-2xl hover:shadow-purple-500/50 hover:scale-105 transition-all duration-300 group overflow-hidden"
        onClick={() => navigate('/auth')}>
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          <div className="relative flex flex-col items-center gap-1">
            <span className="text-lg lg:text-xl">🚀 Find internship Smarter</span>
            <span className="text-xs opacity-90">Free for students · Paid for recruiters</span>
          </div>
        </button>

        {/* Trust badge */}
        <div className="mt-4 text-center relative z-10">
          <p className="text-xs text-gray-600">
            Join <span className="font-bold text-purple-600">500+</span> recruiters finding real talent
          </p>
        </div>

      </div>

    </div>
  </div>
</div>



  );
}
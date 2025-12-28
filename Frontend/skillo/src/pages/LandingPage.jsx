  import React, { useState, useEffect } from 'react';
  import { CheckCircle, Clock, Target, Users, Briefcase, TrendingUp, ArrowRight, Star, Award, Zap } from 'lucide-react';

  export default function LandingPage() {
    const [currentSlide, setCurrentSlide] = useState(0);
    
    const testimonials = [
      { icon: <Star className="w-8 h-8" />, title: "500+ Companies Trust Us", desc: "Leading organizations use Skillo for intern hiring", color: "from-yellow-400 to-orange-500" },
      { icon: <Award className="w-8 h-8" />, title: "70% Faster Screening", desc: "Reduce your hiring time dramatically", color: "from-blue-400 to-purple-500" },
      { icon: <Zap className="w-8 h-8" />, title: "Real Skills Tested", desc: "Task-based evaluation shows actual capabilities", color: "from-green-400 to-emerald-500" },
      { icon: <Target className="w-8 h-8" />, title: "95% Accuracy Rate", desc: "Better candidate-job fit with skill verification", color: "from-pink-400 to-red-500" }
    ];

    useEffect(() => {
      const timer = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % testimonials.length);
      }, 3000);
      return () => clearInterval(timer);
    }, []);

    const navigateToAuth = () => {
      window.location.href = '/auth'; // Update this based on your routing setup
    };

    const scrollToSection = (id) => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
    <div className="min-h-screen overflow-x-hidden bg-gradient-to-br from-purple-400 via-purple-300 to-blue-300 pt-20">
        
{/* Header/Navigation */}
<header className="fixed top-0 left-0 right-0 z-50 bg-white/10 backdrop-blur-xl border-b border-white/20">
  <div className="max-w-7xl mx-auto px-8 py-5 flex items-center justify-between">
    {/* Logo */}
    <div className="flex items-center gap-4">
      <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg">
        S
      </div>
      <span className="text-2xl md:text-3xl font-bold text-gray-900">Skillo</span>
    </div>

    {/* Nav */}
    <nav className="hidden md:flex items-center gap-8">
      {['problem', 'solution', 'how-it-works', 'business'].map((id) => (
        <span
          key={id}
          onClick={() => scrollToSection(id)}
          className="text-gray-800 hover:text-purple-700 font-semibold transition cursor-pointer text-lg"
        >
          {id === 'how-it-works' ? 'How It Works' : id.charAt(0).toUpperCase() + id.slice(1)}
        </span>
      ))}
    </nav>

    {/* CTA */}
    <button 
      onClick={navigateToAuth}
      className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-7 py-2.5 rounded-xl font-bold text-lg hover:shadow-xl hover:scale-[1.03] transition-all whitespace-nowrap"
    >
      Get Started
    </button>
  </div>
</header>

        {/* Hero Section */}
        <section className="min-h-screen flex items-center justify-center px-6 py-20">
          <div className="w-full max-w-[1400px] rounded-3xl shadow-2xl overflow-hidden backdrop-blur-2xl bg-white/20 border border-white/30">
            <div className="grid grid-cols-1 lg:grid-cols-2 lg:h-[550px]">
              
              {/* Left Section */}
              <div className="py-16 px-10 lg:py-20 lg:px-14 flex flex-col items-center justify-center text-white bg-purple-700/30 backdrop-blur-xl">
                <div className="max-w-md text-center">
                  <blockquote className="text-base md:text-lg lg:text-xl font-medium mb-6 lg:mb-8 leading-relaxed text-white/90">
                    "Resumes don't show real skills. Skillo helps recruiters identify skill-ready interns through practical, task-based screening."
                  </blockquote>
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 lg:w-14 lg:h-14 bg-white/20 rounded-full mb-3 flex items-center justify-center text-xl lg:text-2xl">
                      🎓
                    </div>
                    <div className="font-semibold text-sm lg:text-base">Internship Hiring Problem</div>
                  </div>
                </div>
              </div>

              {/* Right Section */}
              <div className="py-16 px-10 lg:py-20 lg:px-14 flex flex-col justify-center bg-gradient-to-br from-white/20 to-purple-100/30 backdrop-blur-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-20 h-20 lg:w-28 lg:h-28 bg-purple-400/20 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-0 w-28 h-28 lg:w-36 lg:h-36 bg-blue-400/20 rounded-full blur-3xl"></div>

                <h2 className="text-3xl lg:text-4xl font-black text-gray-900 leading-tight mb-2 relative z-10">
                  Hire interns by <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600">skills</span>, not resumes.
                </h2>

                <div className="space-y-2.5 mb-5 relative z-10 mt-5">
                  {[
                    { icon: '✅', text: 'Task-based screening', color: 'from-green-400 to-emerald-500' },
                    { icon: '⏱️', text: 'Time-limited evaluations', color: 'from-orange-400 to-red-500' },
                    { icon: '🎯', text: 'Accurate shortlisting', color: 'from-purple-400 to-pink-500' }
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center gap-3 p-3.5 rounded-xl bg-white/60 backdrop-blur-sm border border-white/40 shadow-md hover:shadow-xl hover:scale-105 transition-all duration-300 cursor-pointer group">
                      <div className={`w-9 h-9 rounded-lg bg-gradient-to-br ${item.color} flex items-center justify-center text-lg group-hover:rotate-12 transition-transform`}>
                        {item.icon}
                      </div>
                      <span className="font-semibold text-gray-800 text-sm lg:text-base">{item.text}</span>
                    </div>
                  ))}
                </div>

                {/* <button 
                  onClick={navigateToAuth}
                  className="relative z-10 w-full p-5 rounded-2xl bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold text-base lg:text-lg shadow-2xl hover:shadow-purple-500/50 hover:scale-105 transition-all duration-300 group overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="relative flex flex-col items-center gap-1">
                    <span className="text-lg lg:text-xl">🚀 Find Internship Smarter</span>
                    <span className="text-xs opacity-90">Free for students · Paid for recruiters</span>
                  </div>
                </button> */}

                <div className="mt-4 text-center relative z-10">
                  <p className="text-xs text-gray-600">
                    Join <span className="font-bold text-purple-600">500+</span> recruiters finding real talent
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Carousel Section - Stats & Features */}
        <section className="py-16 px-6 overflow-hidden">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl lg:text-4xl font-black text-gray-900 text-center mb-4">
              Why Top Companies Choose <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600">Skillo</span>
            </h2>
            <p className="text-center text-gray-700 mb-10 max-w-2xl mx-auto">
              Join the fastest-growing platform for skill-based internship hiring
            </p>
            
            {/* Carousel */}
            <div className="relative h-64 mb-8">
              {testimonials.map((item, idx) => (
                <div
                  key={idx}
                  className={`absolute inset-0 transition-all duration-500 ${
                    idx === currentSlide 
                      ? 'opacity-100 scale-100' 
                      : 'opacity-0 scale-95 pointer-events-none'
                  }`}
                >
                  <div className="bg-white/30 backdrop-blur-xl rounded-3xl border border-white/40 shadow-2xl p-12 h-full flex flex-col items-center justify-center text-center">
                    <div className={`w-20 h-20 bg-gradient-to-br ${item.color} rounded-full flex items-center justify-center text-white mb-6 shadow-xl`}>
                      {item.icon}
                    </div>
                    <h3 className="text-3xl font-black text-gray-900 mb-3">{item.title}</h3>
                    <p className="text-lg text-gray-700 max-w-md">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Carousel Indicators */}
            <div className="flex justify-center gap-2">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentSlide(idx)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    idx === currentSlide 
                      ? 'w-8 bg-gradient-to-r from-purple-600 to-blue-600' 
                      : 'w-2 bg-white/40'
                  }`}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Problem Section */}
        <section id="problem" className="py-20 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="bg-white/20 backdrop-blur-xl rounded-3xl border border-white/30 shadow-2xl p-10 lg:p-16">
              <h2 className="text-4xl lg:text-5xl font-black text-gray-900 mb-6 text-center">
                The Internship Hiring Problem
              </h2>
              <p className="text-center text-gray-700 text-lg mb-12 max-w-3xl mx-auto">
                Recruiters face significant challenges in identifying qualified interns efficiently.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  { icon: '📥', title: 'Volume Overload', desc: 'Recruiters receive hundreds of internship applications for each role.' },
                  { icon: '📄', title: 'Resume Limitations', desc: 'Resumes and marks do not show real working skills or practical ability.' },
                  { icon: '⏰', title: 'Time-Consuming', desc: 'Screening applications manually takes hours and increases workload.' },
                  { icon: '❌', title: 'Selection Risk', desc: 'Wrong intern selection leads to wasted time and training costs.' }
                ].map((item, idx) => (
                  <div key={idx} className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-white/40 hover:shadow-xl hover:scale-105 transition-all duration-300">
                    <div className="text-4xl mb-4">{item.icon}</div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                    <p className="text-gray-700">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Solution Section */}
        <section id="solution" className="py-20 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="bg-white/20 backdrop-blur-xl rounded-3xl border border-white/30 shadow-2xl p-10 lg:p-16">
              <h2 className="text-4xl lg:text-5xl font-black text-gray-900 mb-6 text-center">
                What is <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600">Skillo</span>?
              </h2>
              <p className="text-center text-gray-700 text-lg mb-12 max-w-3xl mx-auto">
                Skillo is a task-based internship screening platform that revolutionizes how recruiters evaluate candidates.
              </p>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div className="space-y-6">
                  {[
                    { icon: <Target className="w-6 h-6" />, title: 'Skill-Based Evaluation', desc: 'Students are assessed using practical, role-specific tasks.' },
                    { icon: <Clock className="w-6 h-6" />, title: 'Time-Limited Tasks', desc: 'Candidates complete timed assignments that test real abilities.' },
                    { icon: <CheckCircle className="w-6 h-6" />, title: 'Performance-Based Selection', desc: 'Selection depends on task performance, not just credentials.' },
                    { icon: <Users className="w-6 h-6" />, title: 'Early Candidate Screening', desc: 'Recruiters evaluate candidates before conducting interviews.' }
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-start gap-4 bg-white/60 backdrop-blur-sm rounded-xl p-5 border border-white/40">
                      <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-blue-600 rounded-xl flex items-center justify-center text-white flex-shrink-0">
                        {item.icon}
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-900 mb-1">{item.title}</h3>
                        <p className="text-sm text-gray-700">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="bg-gradient-to-br from-purple-500 to-blue-500 rounded-2xl p-8 text-white shadow-2xl">
                  <h3 className="text-2xl font-bold mb-4">How It's Different</h3>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-2">
                      <ArrowRight className="w-5 h-5" />
                      <span>No more resume scanning</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <ArrowRight className="w-5 h-5" />
                      <span>Practical skills over theory</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <ArrowRight className="w-5 h-5" />
                      <span>Faster hiring decisions</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <ArrowRight className="w-5 h-5" />
                      <span>Reduced hiring risk</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section id="how-it-works" className="py-20 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="bg-white/20 backdrop-blur-xl rounded-3xl border border-white/30 shadow-2xl p-10 lg:p-16">
              <h2 className="text-4xl lg:text-5xl font-black text-gray-900 mb-6 text-center">
                What Skillo Does
              </h2>
              <p className="text-center text-gray-700 text-lg mb-12 max-w-3xl mx-auto">
                A streamlined process that connects recruiters with skilled candidates.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { num: '1', icon: '📋', title: 'Post Internships', desc: 'Recruiters post internship roles with company details.' },
                  { num: '2', icon: '✍️', title: 'Assign Tasks', desc: 'Time-limited practical tasks are assigned to applicants.' },
                  { num: '3', icon: '📊', title: 'Collect Submissions', desc: 'All candidate submissions collected in one platform.' },
                  { num: '4', icon: '✅', title: 'Shortlist Faster', desc: 'Recruiters shortlist skilled candidates quickly.' }
                ].map((item, idx) => (
                  <div key={idx} className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-white/40 hover:shadow-xl hover:scale-105 transition-all duration-300 text-center">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-blue-600 rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto mb-4">
                      {item.num}
                    </div>
                    <div className="text-4xl mb-3">{item.icon}</div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                    <p className="text-sm text-gray-700">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Business Model Section */}
        <section id="business" className="py-20 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="bg-white/20 backdrop-blur-xl rounded-3xl border border-white/30 shadow-2xl p-10 lg:p-16">
              <h2 className="text-4xl lg:text-5xl font-black text-gray-900 mb-6 text-center">
                Business Model
              </h2>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
                <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-8 border-2 border-green-200">
                  <div className="text-4xl mb-4">👥</div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">Who Pays?</h3>
                  <div className="space-y-3">
                    <div className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                      <p className="text-gray-700"><strong>Recruiters & Companies</strong> are paying customers</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                      <p className="text-gray-700"><strong>Students</strong> use platform free of cost</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                      <p className="text-gray-700">Companies pay to post task-based internship roles</p>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-8 border-2 border-purple-200">
                  <div className="text-4xl mb-4">💰</div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">Why Pay?</h3>
                  <div className="space-y-3">
                    <div className="flex items-start gap-2">
                      <TrendingUp className="w-5 h-5 text-purple-600 mt-0.5" />
                      <p className="text-gray-700">Resume screening is slow and inefficient</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <TrendingUp className="w-5 h-5 text-purple-600 mt-0.5" />
                      <p className="text-gray-700">Wrong selection increases training costs</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <TrendingUp className="w-5 h-5 text-purple-600 mt-0.5" />
                      <p className="text-gray-700">Skillo reduces screening time and hiring risk</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <TrendingUp className="w-5 h-5 text-purple-600 mt-0.5" />
                      <p className="text-gray-700">Better hiring outcomes justify the investment</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-8 border border-white/40">
                <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Value Proposition</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <Briefcase className="w-12 h-12 text-purple-600 mx-auto mb-3" />
                    <h4 className="font-bold text-gray-900 mb-1">For Recruiters</h4>
                    <p className="text-sm text-gray-700">Skill-verified candidates ready for interviews</p>
                  </div>
                  <div className="text-center">
                    <Clock className="w-12 h-12 text-purple-600 mx-auto mb-3" />
                    <h4 className="font-bold text-gray-900 mb-1">Save Time</h4>
                    <p className="text-sm text-gray-700">Reduce screening time by 70%</p>
                  </div>
                  <div className="text-center">
                    <Target className="w-12 h-12 text-purple-600 mx-auto mb-3" />
                    <h4 className="font-bold text-gray-900 mb-1">Better Quality</h4>
                    <p className="text-sm text-gray-700">Hire based on real skills, not paper credentials</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-3xl p-12 shadow-2xl">
              <h2 className="text-4xl font-black text-white mb-4">Ready to Find Your Internship Smarter?</h2>
              <p className="text-white/90 text-lg mb-8">
                Join hundreds of companies already using Skillo to find skilled interns.
              </p>
              <button onClick={navigateToAuth} className="bg-white text-blue-600 px-10 py-4 rounded-xl font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all duration-300">
                Get Started for Free
              </button>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-white/10 backdrop-blur-xl border-t border-white/20 py-12 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg flex items-center justify-center text-white font-bold">
                    S
                  </div>
                  <span className="text-xl font-bold text-gray-900">Skillo</span>
                </div>
                <p className="text-sm text-gray-700">
                  Get hired by skills, not resumes.
                </p>
              </div>
              
              <div>
                <h4 className="font-bold text-gray-900 mb-3">Product</h4>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li><a onClick={() => scrollToSection('problem')} href="#" className="hover:text-gray-800 text-blue-600">Problem</a></li>
                  <li><a onClick={() => scrollToSection('solution')} href="#" className="hover:text-gray-600 text-blue-600">Solution</a></li>
                  <li><a onClick={() => scrollToSection('how-it-works')} href="#" className="hover:text-gray-600 text-blue-600">How It Works</a></li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-bold text-gray-900 mb-3">Company</h4>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li><a href="#" className="hover:text-gray-600 text-blue-600">About Us</a></li>
                  <li><a href="#" className="hover:text-gray-600 text-blue-600">Contact</a></li>
                  <li><a href="#" className="hover:text-gray-600 text-blue-600">Careers</a></li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-bold text-gray-900 mb-3">Legal</h4>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li><a href="#" className="hover:text-gray-600 text-blue-600">Privacy Policy</a></li>
                  <li><a href="#" className="hover:text-gray-600 text-blue-600">Terms of Service</a></li>
                </ul>
              </div>
            </div>
            
            <div className="border-t border-white/20 pt-8 text-center text-sm text-gray-700">
              <p>© 2025 Skillo. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>
    );
  }
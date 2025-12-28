// pages/StudentDashboard.jsx
import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Clock, FileText, CheckCircle, AlertTriangle, Award } from 'lucide-react';

const mockUser = {
  name: "Rahul Sharma",
  email: "rahul.sharma@example.com"
};

const mockInternships = [
  {
    id: 1,
    company: 'Google',
    role: 'Frontend Developer Intern',
    location: 'Bangalore',
    duration: '3 Months',
    stipend: '₹45,000',
    task: 'Build a responsive dashboard using React and Tailwind CSS.',
    timeLimit: 60,
    status: 'submitted',
    deadline: '2025-06-30'
  },
  {
    id: 2,
    company: 'Microsoft',
    role: 'Cloud Engineering Intern',
    location: 'Hyderabad',
    duration: '4 Months',
    stipend: '₹50,000',
    task: 'Deploy a serverless app on Azure with authentication.',
    timeLimit: 90,
    status: 'pending',
    deadline: '2025-07-15'
  },
  {
    id: 3,
    company: 'Amazon',
    role: 'SDE Intern',
    location: 'Bangalore',
    duration: '6 Months',
    stipend: '₹60,000',
    task: 'Implement a product recommendation algorithm in Python.',
    timeLimit: 120,
    status: 'pending',
    deadline: '2025-07-20'
  },
  {
    id: 4,
    company: 'Zoho',
    role: 'Full Stack Intern',
    location: 'Chennai',
    duration: '3 Months',
    stipend: '₹25,000',
    task: 'Create a CRUD app with Node.js, Express, and MongoDB.',
    timeLimit: 45,
    status: 'reviewed',
    deadline: '2025-06-25'
  },
  {
    id: 5,
    company: 'Adobe',
    role: 'UI/UX Design Intern',
    location: 'Noida',
    duration: '2 Months',
    stipend: '₹30,000',
    task: 'Design a mobile app prototype for task management.',
    timeLimit: 30,
    status: 'pending',
    deadline: '2025-07-05'
  },
  {
    id: 6,
    company: 'Flipkart',
    role: 'Data Science Intern',
    location: 'Bangalore',
    duration: '3 Months',
    stipend: '₹35,000',
    task: 'Analyze customer behavior dataset and visualize insights.',
    timeLimit: 75,
    status: 'submitted',
    deadline: '2025-07-10'
  },
  {
    id: 7,
    company: 'Infosys',
    role: 'Java Developer Intern',
    location: 'Pune',
    duration: '4 Months',
    stipend: '₹20,000',
    task: 'Build a REST API for a library management system.',
    timeLimit: 50,
    status: 'pending',
    deadline: '2025-07-25'
  },
  {
    id: 8,
    company: 'Tata Consultancy Services',
    role: 'DevOps Intern',
    location: 'Mumbai',
    duration: '3 Months',
    stipend: '₹22,000',
    task: 'Set up CI/CD pipeline using GitHub Actions and Docker.',
    timeLimit: 60,
    status: 'pending',
    deadline: '2025-08-01'
  },
  {
    id: 9,
    company: 'Paytm',
    role: 'Mobile App Intern',
    location: 'Noida',
    duration: '3 Months',
    stipend: '₹32,000',
    task: 'Develop a payment feature in Flutter with local storage.',
    timeLimit: 70,
    status: 'submitted',
    deadline: '2025-06-28'
  },
  {
    id: 10,
    company: 'Ola',
    role: 'Backend Intern',
    location: 'Bangalore',
    duration: '4 Months',
    stipend: '₹28,000',
    task: 'Design a scalable ride-matching microservice in Go.',
    timeLimit: 80,
    status: 'pending',
    deadline: '2025-07-18'
  },
  {
    id: 11,
    company: 'Byju\'s',
    role: 'Content Tech Intern',
    location: 'Remote',
    duration: '2 Months',
    stipend: '₹18,000',
    task: 'Build an interactive quiz component with React.',
    timeLimit: 40,
    status: 'reviewed',
    deadline: '2025-06-20'
  },
  {
    id: 12,
    company: 'Swiggy',
    role: 'QA Automation Intern',
    location: 'Bangalore',
    duration: '3 Months',
    stipend: '₹24,000',
    task: 'Write Selenium test scripts for checkout flow.',
    timeLimit: 55,
    status: 'pending',
    deadline: '2025-07-22'
  }
];

export default function Dashboard() {
  const navigate = useNavigate();
  const [isLoaded, setIsLoaded] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [hasNotification, setHasNotification] = useState(true); // Mock: true for demo
  const statsRef = useRef(null);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const startTask = (task) => {
    localStorage.setItem('skillo_current_task', JSON.stringify(task));
    navigate('/taskroom');
  };

  const stats = {
    total: mockInternships.length,
    pending: mockInternships.filter(i => i.status === 'pending').length,
    submitted: mockInternships.filter(i => i.status === 'submitted').length,
    shortlisted: mockInternships.filter(i => i.status === 'reviewed').length
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-400 via-purple-300 to-blue-300 p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header: Skillo Branding + Stats + Profile */}
        <div 
          ref={statsRef}
          className={`bg-white/20 backdrop-blur-xl rounded-2xl shadow-xl p-6 mb-8 border border-white/30 transform transition-all duration-700 ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            {/* Skillo Logo + Welcome Message */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-lg">
                  S
                </div>
                <span className="text-2xl font-bold text-gray-900">Skillo</span>
              </div>

              <div className="hidden sm:block h-8 border-l border-gray-300/40 mx-2"></div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">Welcome back, {mockUser.name}!</h2>
                <p className="text-gray-800">{mockUser.email}</p>
              </div>
            </div>

            {/* Stats + Profile Dropdown */}
            <div className="flex items-center gap-4">
              {/* Stats */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full md:w-auto">
                {[
                  { label: 'Applied', value: stats.total, color: 'text-gray-900' },
                  { label: 'Pending', value: stats.pending, color: 'text-amber-800' },
                  { label: 'Submitted', value: stats.submitted, color: 'text-green-800' },
                  { label: 'Shortlisted', value: stats.shortlisted, color: 'text-purple-800' }
                ].map((stat, idx) => (
                  <div 
                    key={stat.label}
                    className={`bg-white/30 backdrop-blur-sm p-3 rounded-lg text-center border border-white/40 transform transition-all duration-500 delay-${idx * 100} ${
                      isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                    }`}
                  >
                    <div className={`font-bold ${stat.color}`}>{stat.value}</div>
                    <div className="text-xs text-gray-700">{stat.label}</div>
                  </div>
                ))}
              </div>

             {/* Profile Dropdown - Aligned After Shortlisted */}
            <div className="relative">
            {/* Profile Button */}
            <button
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="relative w-10 h-10 rounded-full bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center text-white font-bold text-lg shadow-lg hover:scale-105 transition-transform"
                aria-label="Profile"
            >
                👤
                {hasNotification && (
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-white"></span>
                )}
            </button>

            {/* Dropdown Popup */}
            {isProfileOpen && (
                <div
                className="absolute right-0 mt-2 w-60 bg-white/20 backdrop-blur-xl border border-white/30 rounded-xl shadow-xl z-50 overflow-hidden animate-slide-down"
                onMouseEnter={() => setIsProfileOpen(true)}
                onMouseLeave={() => setIsProfileOpen(false)}
                >
                <div className="p-4">
                    <div className="text-center mb-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center text-white font-bold mx-auto mb-2">
                        👤
                    </div>
                    <h3 className="font-bold text-gray-900">{mockUser.name}</h3>
                    <p className="text-sm text-gray-700 truncate">{mockUser.email}</p>
                    </div>

                    {/* Notification Message */}
                    {hasNotification && (
                    <div className="mb-3 p-2 bg-amber-100/50 rounded-lg text-center text-amber-800 text-sm font-medium">
                        🎉 1 task reviewed!
                    </div>
                    )}

                    <button
                    onClick={() => {
                        setHasNotification(false);
                        navigate('/');
                    }}
                    className="w-full py-2 px-4 bg-white/30 hover:bg-white/40 text-gray-900 rounded-lg font-medium transition-colors"
                    >
                    Logout
                    </button>
                </div>
                </div>
            )}
            </div>
            </div>
          </div>
        </div>

        <div className={`mb-8 transform transition-all duration-700 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Your Internship Tasks</h1>
          <p className="text-gray-800">Complete practical tasks to prove your skills</p>
        </div>

        {/* Internship Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockInternships.map((internship, idx) => (
            <div
              key={internship.id}
              className={`bg-white/20 backdrop-blur-xl rounded-2xl border border-white/30 overflow-hidden transition-all duration-500 transform hover:scale-[1.02] hover:shadow-2xl ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: isLoaded ? `${idx * 80}ms` : '0ms' }}
            >
              <div className="p-5">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-white/30 flex items-center justify-center flex-shrink-0 border border-white/40 transition-transform hover:rotate-12">
                    <FileText className="w-6 h-6 text-purple-700" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-bold text-gray-900 truncate">{internship.role}</h3>
                    <p className="text-gray-800 text-sm">{internship.company}</p>
                    <p className="text-gray-700 text-xs">{internship.location} • {internship.duration}</p>
                    <p className="text-blue-800 font-medium text-sm mt-1">₹{internship.stipend}/month</p>
                  </div>
                </div>

                <div className="mt-4 flex justify-between items-center text-xs">
                  <span className="text-gray-700">Due: {internship.deadline}</span>
                  
                  {internship.status === 'submitted' && (
                    <span className="inline-flex items-center gap-1 text-green-700 font-medium animate-pulse-slow">
                      <CheckCircle className="w-4 h-4" /> Submitted
                    </span>
                  )}
                  {internship.status === 'reviewed' && (
                    <span className="inline-flex items-center gap-1 text-purple-700 font-medium animate-pulse-slow">
                      <Award className="w-4 h-4" /> Shortlisted!
                    </span>
                  )}
                  {internship.status === 'pending' && (
                    <span className="inline-flex items-center gap-1 text-amber-700 font-medium">
                      <Clock className="w-4 h-4" /> Pending
                    </span>
                  )}
                </div>

                {internship.status === 'pending' && (
                  <button
                    onClick={() => startTask(internship)}
                    className="mt-4 w-full py-2.5 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl font-medium text-sm hover:shadow-lg transition-all duration-300 relative overflow-hidden group"
                  >
                    <span className="relative z-10">Start Task ({internship.timeLimit} min)</span>
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transform -skew-x-12 translate-x-[-100%] group-hover:translate-x-[200%] transition-transform duration-700"></div>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Animations */}
      <style jsx>{`
        @keyframes slide-down {
          from {
            opacity: 0;
            transform: translateY(-10px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        .animate-slide-down {
          animation: slide-down 0.25s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
        }
        @keyframes pulse-slow {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
        }
        .animate-pulse-slow {
          animation: pulse-slow 2s infinite;
        }
      `}</style>
    </div>
  );
}
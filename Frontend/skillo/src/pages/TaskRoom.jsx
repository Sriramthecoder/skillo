// pages/TaskRoom.jsx
import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Camera, Clock, AlertTriangle, CheckCircle } from 'lucide-react';

export default function TaskRoom() {
  const navigate = useNavigate();
  const [task, setTask] = useState(null);
  const [timeLeft, setTimeLeft] = useState(null); // ← Start as null
  const [isMalpractice, setIsMalpractice] = useState(false);
  const timerRef = useRef(null);
  const videoRef = useRef(null);

  // Load task from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('skillo_current_task');
    if (!saved) {
      alert("No task found. Returning to dashboard.");
      return navigate('/');
    }

    const parsed = JSON.parse(saved);
    setTask(parsed);
    setTimeLeft(parsed.timeLimit * 60); // Set timer only after task is loaded
  }, []);

  // Start timer only when timeLeft is set
  useEffect(() => {
    if (timeLeft === null) return; // Don't start until task is ready

    timerRef.current = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) {
          clearInterval(timerRef.current);
          handleExit('timeout');
          return 0;
        }
        return t - 1;
      });
    }, 1000);

    return () => clearInterval(timerRef.current);
  }, [timeLeft]);

  // Malpractice detection (tab/window switch)
  useEffect(() => {
    const handleBlur = () => {
      setTimeout(() => {
        if (!document.hasFocus() || document.hidden) {
          setIsMalpractice(true);
          setTimeout(() => handleExit('malpractice'), 2000);
        }
      }, 300);
    };

    window.addEventListener('blur', handleBlur);
    document.addEventListener('visibilitychange', handleBlur);

    return () => {
      window.removeEventListener('blur', handleBlur);
      document.removeEventListener('visibilitychange', handleBlur);
    };
  }, []);

  // Camera setup
  useEffect(() => {
    if (!task) return;
    navigator.mediaDevices.getUserMedia({ video: true })
      .then(stream => {
        if (videoRef.current) videoRef.current.srcObject = stream;
      })
      .catch(err => console.warn("Camera access denied"));
  }, [task]);

  const handleExit = (reason) => {
    localStorage.removeItem('skillo_current_task'); // Clean up

    if (reason === 'malpractice') {
      alert("Test terminated due to suspicious activity. You may retry after 24 hours.");
    } else if (reason === 'timeout') {
      alert("Time's up! Your task was auto-submitted.");
    } else if (reason === 'submitted') {
      alert("Task submitted successfully!");
    }

    navigate('/'); // Back to dashboard
  };

  const formatTime = (s) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m}:${sec < 10 ? '0' : ''}${sec}`;
  };

  if (isMalpractice) {
    return (
      <div className="fixed inset-0 bg-red-900/90 flex flex-col items-center justify-center text-white z-50">
        <AlertTriangle className="w-16 h-16 mb-4 text-yellow-300" />
        <h2 className="text-2xl font-bold mb-2">Test Terminated</h2>
        <p className="text-center max-w-md mb-6">
          You left the browser tab or window. This is considered malpractice.
        </p>
        <button
          onClick={() => navigate('/')}
          className="px-6 py-3 bg-white text-red-800 rounded-lg font-bold"
        >
          Return to Dashboard
        </button>
      </div>
    );
  }

  if (!task || timeLeft === null) {
    return (
      <div className="fixed inset-0 bg-gray-900 flex items-center justify-center text-white">
        <div className="animate-spin w-10 h-10 border-4 border-purple-500 rounded-full"></div>
        <p className="ml-3">Loading task...</p>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-gray-900 text-white z-40 overflow-hidden">
      {/* Header */}
      <div className="bg-purple-800 p-4 flex justify-between items-center">
        <div>
          <h1 className="font-bold">{task.role}</h1>
          <p className="text-sm opacity-80">{task.company}</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1">
            <Clock className="w-5 h-5" />
            <span>{formatTime(timeLeft)}</span>
          </div>
          <button
            onClick={() => handleExit('manual')}
            className="text-sm bg-gray-700 px-3 py-1 rounded hover:bg-gray-600"
          >
            Exit
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex h-[calc(100vh-64px)]">
        {/* Code Area */}
        <div className="flex-1 p-6">
          <div className="bg-gray-800 p-4 rounded-lg h-full">
            <h3 className="font-bold mb-2">Task Instructions</h3>
            <p className="text-gray-300 mb-4">{task.task}</p>
            <textarea
              placeholder="// Write your code here..."
              className="w-full h-64 bg-gray-700 text-green-400 p-4 rounded font-mono text-sm"
            />
            <button
              onClick={() => handleExit('submitted')}
              disabled={timeLeft > 0}
              className={`mt-4 px-6 py-2 rounded font-bold ${
                timeLeft === 0
                  ? 'bg-green-600 hover:bg-green-700'
                  : 'bg-gray-600 cursor-not-allowed text-gray-400'
              }`}
            >
              Submit Task
            </button>
          </div>
        </div>

        {/* Proctoring Panel */}
        <div className="w-80 p-4 bg-gray-800">
          <h3 className="font-bold mb-2">Live Proctoring</h3>
          <video
            ref={videoRef}
            autoPlay
            muted
            playsInline
            className="w-full h-48 bg-black rounded mb-2"
          />
          <div className="text-xs text-yellow-300 flex items-center gap-1">
            <AlertTriangle className="w-4 h-4" />
            Do not switch tabs or windows
          </div>
        </div>
      </div>
    </div>
  );
}
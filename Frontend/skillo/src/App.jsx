import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage.jsx';  // Your existing landing page component
import AuthPage from './pages/AuthPage.jsx';        // Your new login/signup page component
import Dashboard from './pages/Dashboard.jsx';
import TaskRoom from './pages/TaskRoom.jsx';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/taskroom" element={<TaskRoom />} />
      </Routes>
    </Router>
  );
}

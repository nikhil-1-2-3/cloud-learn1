import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import AIChatbot from './components/chat/AIChatbot';

// Auth Pages
import Login from './pages/Login';
import Signup from './pages/Signup';
import PasswordRecovery from './pages/PasswordRecovery';

// Main App Pages
import Dashboard from './pages/Dashboard';
import SkillAssessment from './pages/SkillAssessment';
import CareerRoadmap from './pages/CareerRoadmap';
import Courses from './pages/Courses';
import MarketTrends from './pages/MarketTrends';
import Profile from './pages/Profile';
import ResumeImprovement from './pages/ResumeImprovement';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/password-recovery" element={<PasswordRecovery />} />

          {/* Protected Routes */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/assessment"
            element={
              <ProtectedRoute>
                <SkillAssessment />
              </ProtectedRoute>
            }
          />
          <Route
            path="/roadmaps"
            element={
              <ProtectedRoute>
                <CareerRoadmap />
              </ProtectedRoute>
            }
          />
          <Route
            path="/courses"
            element={
              <ProtectedRoute>
                <Courses />
              </ProtectedRoute>
            }
          />
          <Route
            path="/market-trends"
            element={
              <ProtectedRoute>
                <MarketTrends />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />
          <Route
            path="/resume"
            element={
              <ProtectedRoute>
                <ResumeImprovement />
              </ProtectedRoute>
            }
          />

          {/* Default Route */}
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          
          {/* 404 Route */}
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
        
        {/* AI Chatbot - Available on all pages */}
        <AIChatbot />
      </Router>
    </AuthProvider>
  );
}

export default App;

import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';

// Context
import { AuthProvider } from './context/AuthContext';

// Pages
import Login from './pages/Login';
import Register from './pages/Register';
import StudentDashboard from './pages/StudentDashboard';
import AdminDashboard from './pages/AdminDashboard';
import MCQTest from './pages/MCQTest';
import CodingTest from './pages/CodingTest';
import Result from './pages/Result';
import ApplyLeave from './pages/ApplyLeave';

// Components
import ProtectedRoute from './components/ProtectedRoute';
import LoaderDemo from './components/LoaderDemo';
import TailwindDemo from './components/TailwindDemo';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          {/* Demo Routes */}
          <Route path="/loader-demo" element={<LoaderDemo />} />
          <Route path="/tailwind-demo" element={<TailwindDemo />} />
          
          {/* Direct Dashboard Access (No Auth Required) */}
          <Route path="/dashboard" element={<StudentDashboard />} />
          <Route path="/admin-dashboard" element={<AdminDashboard />} />
          
          {/* Protected Student Routes */}
          <Route 
            path="/student/dashboard" 
            element={
              <ProtectedRoute>
                <StudentDashboard />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/student/mcq-test" 
            element={
              <ProtectedRoute>
                <MCQTest />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/student/coding-test" 
            element={
              <ProtectedRoute>
                <CodingTest />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/student/result/:resultId" 
            element={
              <ProtectedRoute>
                <Result />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/student/apply-leave" 
            element={
              <ProtectedRoute>
                <ApplyLeave />
              </ProtectedRoute>
            } 
          />
          
          {/* Alternative routes without /student prefix - redirect to proper routes */}
          <Route path="/apply-leave" element={<Navigate to="/student/apply-leave" replace />} />
          <Route path="/mcq-test" element={<Navigate to="/student/mcq-test" replace />} />
          <Route path="/coding-test" element={<Navigate to="/student/coding-test" replace />} />
          <Route path="/result" element={<Navigate to="/student/dashboard" replace />} />
          <Route path="/result/:resultId" element={<Navigate to="/student/result/:resultId" replace />} />
          
          {/* Protected Admin Routes */}
          <Route 
            path="/admin/dashboard" 
            element={
              <ProtectedRoute>
                <AdminDashboard />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/requests" 
            element={
              <ProtectedRoute>
                <AdminDashboard />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/analytics" 
            element={
              <ProtectedRoute>
                <AdminDashboard />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/students" 
            element={
              <ProtectedRoute>
                <AdminDashboard />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/tests" 
            element={
              <ProtectedRoute>
                <AdminDashboard />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/leaves" 
            element={
              <ProtectedRoute>
                <AdminDashboard />
              </ProtectedRoute>
            } 
          />
          
          {/* Default Route */}
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          
          {/* 404 Not Found */}
          <Route 
            path="*" 
            element={
              <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="text-center">
                  <h1 className="text-6xl font-bold text-gray-900 mb-4">404</h1>
                  <p className="text-xl text-gray-600 mb-8">Page Not Found</p>
                  <a href="/login" className="btn btn-primary">
                    Go to Login
                  </a>
                </div>
              </div>
            } 
          />
        </Routes>
      </div>
    </Router>
    </AuthProvider>
  );
}

export default App;

import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Loader from './components/Loader';

// Pages
import Login from './pages/Login';
import Register from './pages/Register';
import StudentDashboard from './pages/StudentDashboard';
import ApplyLeave from './pages/ApplyLeave';
import MCQTest from './pages/MCQTest';
import CodingTest from './pages/CodingTest';
import Result from './pages/Result';
import AdminDashboard from './pages/AdminDashboard';

function App() {
  const { loading } = useAuth();

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="App">
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Student Routes */}
        <Route
          path="/student/dashboard"
          element={
            <ProtectedRoute role="student">
              <StudentDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/apply-leave"
          element={
            <ProtectedRoute role="student">
              <ApplyLeave />
            </ProtectedRoute>
          }
        />
        <Route
          path="/mcq-test"
          element={
            <ProtectedRoute role="student">
              <MCQTest />
            </ProtectedRoute>
          }
        />
        <Route
          path="/mcq-test/:testId"
          element={
            <ProtectedRoute role="student">
              <MCQTest />
            </ProtectedRoute>
          }
        />
        <Route
          path="/coding-test"
          element={
            <ProtectedRoute role="student">
              <CodingTest />
            </ProtectedRoute>
          }
        />
        <Route
          path="/coding-test/:testId"
          element={
            <ProtectedRoute role="student">
              <CodingTest />
            </ProtectedRoute>
          }
        />
        <Route
          path="/result"
          element={
            <ProtectedRoute role="student">
              <Result />
            </ProtectedRoute>
          }
        />
        <Route
          path="/result/:resultId"
          element={
            <ProtectedRoute role="student">
              <Result />
            </ProtectedRoute>
          }
        />

        {/* Admin Routes */}
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute role="admin">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        {/* Default Route */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </div>
  );
}

export default App;

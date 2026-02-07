import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ProtectedRoute, PublicRoute } from './components/ProtectedRoute';

// Layouts
import StudentLayout from './layouts/StudentLayout';
import AdminLayout from './layouts/AdminLayout';

// Common Pages
import Login from './pages/Login/Login';
import ForgotPassword from './pages/Login/ForgotPassword';
import ResetPassword from './pages/Login/ResetPassword';

// Student Pages
import StudentDashboard from './pages/Student/Dashboard/StudentDashboard';
import Profile from './pages/Student/Profile/Profile';
import ResumeAnalysis from './pages/Student/Resume/ResumeAnalysis';
import CompanyDrives from './pages/Student/Drives/CompanyDrives';
import TestModule from './pages/Student/Test/TestModule';
import Interview from './pages/Student/Interview/Interview';
import Results from './pages/Student/Results/Results';
import Attendance from './pages/Student/Attendance/Attendance';

// Admin Pages
import AdminDashboard from './pages/Admin/Dashboard/AdminDashboard';
import UserManagement from './pages/Admin/UserManagement/UserManagement';
import ResumeScreening from './pages/Admin/ResumeScreening/ResumeScreening';
import DriveManagement from './pages/Admin/DriveManagement/DriveManagement';
import TestConfig from './pages/Admin/TestConfig/TestConfig';
import DecisionPanel from './pages/Admin/DecisionPanel/DecisionPanel';
import AttendanceMonitoring from './pages/Admin/AttendanceMonitoring/AttendanceMonitoring';
import SentimentAnalytics from './pages/Admin/SentimentAnalytics/SentimentAnalytics';
import SystemLogs from './pages/Admin/SystemLogs/SystemLogs';

import './App.css';

function AppRoutes() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route
        path="/login"
        element={
          <PublicRoute>
            <Login />
          </PublicRoute>
        }
      />
      <Route
        path="/forgot-password"
        element={
          <PublicRoute>
            <ForgotPassword />
          </PublicRoute>
        }
      />
      <Route
        path="/reset-password"
        element={
          <PublicRoute>
            <ResetPassword />
          </PublicRoute>
        }
      />

      {/* Student Routes */}
      <Route
        path="/student"
        element={
          <ProtectedRoute allowedRoles={['student']}>
            <StudentLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/student/dashboard" replace />} />
        <Route path="dashboard" element={<StudentDashboard />} />
        <Route path="profile" element={<Profile />} />
        <Route path="resume" element={<ResumeAnalysis />} />
        <Route path="drives" element={<CompanyDrives />} />
        <Route path="tests" element={<TestModule />} />
        <Route path="interview" element={<Interview />} />
        <Route path="results" element={<Results />} />
        <Route path="attendance" element={<Attendance />} />
      </Route>

      {/* Admin Routes */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="users" element={<UserManagement />} />
        <Route path="resume-screening" element={<ResumeScreening />} />
        <Route path="drives" element={<DriveManagement />} />
        <Route path="test-config" element={<TestConfig />} />
        <Route path="decisions" element={<DecisionPanel />} />
        <Route path="attendance" element={<AttendanceMonitoring />} />
        <Route path="sentiment" element={<SentimentAnalytics />} />
        <Route path="logs" element={<SystemLogs />} />
      </Route>

      {/* Default Route */}
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </Router>
  );
}

export default App;

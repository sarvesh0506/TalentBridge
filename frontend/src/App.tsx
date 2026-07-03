import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { StudentDashboard } from './pages/StudentDashboard';
import { StudentProfileView } from './pages/StudentProfileView';
import { StudentDrives } from './pages/StudentDrives';
import { StudentTests } from './pages/StudentTests';
import { StudentChatbot } from './pages/StudentChatbot';
import { OfficerDashboard } from './pages/OfficerDashboard';
import { CompanyDashboard } from './pages/CompanyDashboard';
import { AdminDashboard } from './pages/AdminDashboard';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';

// Protected Route Wrapper
const ProtectedRoute: React.FC<{ children: React.ReactNode; allowedRoles?: string[] }> = ({ children, allowedRoles }) => {
  const { token, user } = useAuth();

  if (!token || !user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.some(r => user.roles.includes(r))) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Navbar />
      <div className="flex flex-1">
        <Sidebar />
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
};

// Route Redirector on Base URL
const HomeRedirector: React.FC = () => {
  const { token, user } = useAuth();

  if (!token || !user) {
    return <Navigate to="/login" replace />;
  }

  const primaryRole = user.roles[0];
  switch (primaryRole) {
    case 'ROLE_STUDENT':
      return <Navigate to="/student/dashboard" replace />;
    case 'ROLE_PLACEMENT_OFFER':
      return <Navigate to="/officer/dashboard" replace />;
    case 'ROLE_HR':
    case 'ROLE_COMPANY':
      return <Navigate to="/company/dashboard" replace />;
    case 'ROLE_ADMIN':
      return <Navigate to="/admin/dashboard" replace />;
    default:
      return <Navigate to="/student/dashboard" replace />;
  }
};

export const AppContent: React.FC = () => {
  return (
    <Router>
      <Routes>
        {/* Authentication routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Redirect base / to dashboard */}
        <Route path="/" element={<HomeRedirector />} />

        {/* Student Module Protected Routes */}
        <Route path="/student/dashboard" element={
          <ProtectedRoute allowedRoles={['ROLE_STUDENT']}><StudentDashboard /></ProtectedRoute>
        } />
        <Route path="/student/profile" element={
          <ProtectedRoute allowedRoles={['ROLE_STUDENT']}><StudentProfileView /></ProtectedRoute>
        } />
        <Route path="/student/drives" element={
          <ProtectedRoute allowedRoles={['ROLE_STUDENT']}><StudentDrives /></ProtectedRoute>
        } />
        <Route path="/student/tests" element={
          <ProtectedRoute allowedRoles={['ROLE_STUDENT']}><StudentTests /></ProtectedRoute>
        } />
        <Route path="/student/chatbot" element={
          <ProtectedRoute allowedRoles={['ROLE_STUDENT']}><StudentChatbot /></ProtectedRoute>
        } />

        {/* Placement Officer Protected Routes */}
        <Route path="/officer/dashboard" element={
          <ProtectedRoute allowedRoles={['ROLE_PLACEMENT_OFFER']}><OfficerDashboard /></ProtectedRoute>
        } />
        <Route path="/officer/drives" element={
          <ProtectedRoute allowedRoles={['ROLE_PLACEMENT_OFFER']}><OfficerDashboard /></ProtectedRoute>
        } />
        <Route path="/officer/students" element={
          <ProtectedRoute allowedRoles={['ROLE_PLACEMENT_OFFER']}><OfficerDashboard /></ProtectedRoute>
        } />

        {/* Company & HR Protected Routes */}
        <Route path="/company/dashboard" element={
          <ProtectedRoute allowedRoles={['ROLE_HR', 'ROLE_COMPANY']}><CompanyDashboard /></ProtectedRoute>
        } />
        <Route path="/company/openings" element={
          <ProtectedRoute allowedRoles={['ROLE_HR', 'ROLE_COMPANY']}><CompanyDashboard /></ProtectedRoute>
        } />
        <Route path="/company/interviews" element={
          <ProtectedRoute allowedRoles={['ROLE_HR', 'ROLE_COMPANY']}><CompanyDashboard /></ProtectedRoute>
        } />

        {/* System Admin Protected Routes */}
        <Route path="/admin/dashboard" element={
          <ProtectedRoute allowedRoles={['ROLE_ADMIN']}><AdminDashboard /></ProtectedRoute>
        } />
        <Route path="/admin/audits" element={
          <ProtectedRoute allowedRoles={['ROLE_ADMIN']}><AdminDashboard /></ProtectedRoute>
        } />

        {/* Wildcard fallback redirects to dashboard */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
};

export const App: React.FC = () => {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
};

export default App;

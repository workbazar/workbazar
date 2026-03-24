import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { AuthProvider, useAuth } from './context/AuthContext';

// Pages
import LandingPage from './pages/LandingPage';
import RegisterPage from './pages/RegisterPage';
import DashboardWorker from './pages/DashboardWorker';
import DashboardRecruiter from './pages/DashboardRecruiter';
import SearchWorkers from './pages/SearchWorkers';
import WorkerProfile from './pages/WorkerProfile';
import PostJob from './pages/PostJob';
import ProfileSetup from './pages/ProfileSetup';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return <div className="loading-screen"><div className="spinner"></div></div>;
  if (!user) return <Navigate to="/" />;
  return children;
};

const AppRoutes = () => {
  const { user } = useAuth();
  return (
    <Routes>
      <Route path="/" element={!user ? <LandingPage /> : <Navigate to="/dashboard" />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/setup" element={<ProtectedRoute><ProfileSetup /></ProtectedRoute>} />
      <Route path="/dashboard" element={
        <ProtectedRoute>
          {user?.role === 'recruiter' ? <DashboardRecruiter /> : <DashboardWorker />}
        </ProtectedRoute>
      } />
      <Route path="/search" element={<SearchWorkers />} />
      <Route path="/worker/:id" element={<WorkerProfile />} />
      <Route path="/post-job" element={<ProtectedRoute><PostJob /></ProtectedRoute>} />
    </Routes>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <AppRoutes />
        <ToastContainer position="top-right" autoClose={3000} theme="colored" />
      </Router>
    </AuthProvider>
  );
}

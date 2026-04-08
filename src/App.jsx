import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { useAuth } from './hooks/useAuth';

// Auth Pages
import { Login } from './pages/auth/Login';
import { ForgotPassword } from './pages/auth/ForgotPassword';

// Dashboard Pages
import { Dashboard } from './pages/dashboard/Dashboard';
import { MyProfile } from './pages/dashboard/MyProfile';

// Manager Pages
import { DocumentsList } from './pages/manager/DocumentsList';
import { IncidentReportFiling } from './pages/manager/IncidentReportFiling';
import { FileTimeline } from './pages/manager/FileTimeline';

// HR Pages
import { NTEFiling } from './pages/hr/NTEFiling';
import { IRTracker } from './pages/hr/IRTracker';
import { AWOLTracker } from './pages/hr/AWOLTracker';

// Styles
import './styles/variables.css';
import './styles/global.css';

function ProtectedRoute({ children }) {
  const { user } = useAuth();
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

function AuthRoute({ children }) {
  const { user } = useAuth();
  if (user) {
    return <Navigate to="/dashboard" replace />;
  }
  return children;
}

function AppContent() {
  return (
    <Routes>
      {/* Auth Routes */}
      <Route path="/login" element={<AuthRoute><Login /></AuthRoute>} />
      <Route path="/forgot-password" element={<AuthRoute><ForgotPassword /></AuthRoute>} />

      {/* Dashboard Routes */}
      <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
      <Route path="/profile" element={<ProtectedRoute><MyProfile /></ProtectedRoute>} />

      {/* Manager Routes */}
      <Route path="/documents" element={<ProtectedRoute><DocumentsList /></ProtectedRoute>} />
      <Route path="/incident-report" element={<ProtectedRoute><IncidentReportFiling /></ProtectedRoute>} />
      <Route path="/file-timeline" element={<ProtectedRoute><FileTimeline /></ProtectedRoute>} />

      {/* HR Routes */}
      <Route path="/nte-filing" element={<ProtectedRoute><NTEFiling /></ProtectedRoute>} />
      <Route path="/ir-tracker" element={<ProtectedRoute><IRTracker /></ProtectedRoute>} />
      <Route path="/awol-tracker" element={<ProtectedRoute><AWOLTracker /></ProtectedRoute>} />

      {/* Default Route */}
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </AuthProvider>
  );
}

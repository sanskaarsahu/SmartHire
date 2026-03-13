import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { MockDataProvider } from "./context/MockDataContext";
import { AuthProvider } from "./context/AuthContext";
import { ToastProvider } from "./context/ToastContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";

// Layouts
import DashboardLayout from "./components/layout/DashboardLayout";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";

// Job Seeker Pages
import SeekerDashboard from "./pages/JobSeeker/Dashboard";
import ResumeUpload from "./pages/JobSeeker/ResumeUpload";
import AnalyzeJob from "./pages/JobSeeker/AnalyzeJob";

// Recruiter Pages
import Profile from "./pages/JobSeeker/Profile";
import Jobs from "./pages/Jobs";
import RecruiterDashboard from "./pages/Recruiter/Dashboard";
import PostJob from "./pages/Recruiter/PostJob";
import Candidates from "./pages/Recruiter/Candidates";

import RecruiterLogin from "./pages/Recruiter/Login";
import RecruiterRegister from "./pages/Recruiter/Register";

function App() {
  return (
    <MockDataProvider>
      <AuthProvider>
        <ToastProvider>
          <Router>
            <div className="min-h-screen bg-slate-50 dark:bg-dark-bg text-slate-900 dark:text-dark-text transition-colors duration-300">
              <Routes>
                <Route path="/" element={<Landing />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                {/* Job Seeker Routes */}
                <Route path="/seeker" element={<ProtectedRoute><DashboardLayout role="seeker"><SeekerDashboard /></DashboardLayout></ProtectedRoute>} />
                <Route path="/seeker/resume" element={<ProtectedRoute><DashboardLayout role="seeker"><ResumeUpload /></DashboardLayout></ProtectedRoute>} />
                <Route path="/seeker/analyze" element={<ProtectedRoute><DashboardLayout role="seeker"><AnalyzeJob /></DashboardLayout></ProtectedRoute>} />
                <Route path="/seeker/profile" element={<ProtectedRoute><DashboardLayout role="seeker"><Profile /></DashboardLayout></ProtectedRoute>} />

                {/* Recruiter Routes */}
                <Route path="/recruiter/login" element={<RecruiterLogin />} />
                <Route path="/recruiter/register" element={<RecruiterRegister />} />

                <Route path="/jobs" element={
                  <>
                    <Navbar />
                    <Jobs />
                  </>
                } />

                <Route path="/recruiter" element={<DashboardLayout role="recruiter"><RecruiterDashboard /></DashboardLayout>} />
                <Route path="/recruiter/post-job" element={<DashboardLayout role="recruiter"><PostJob /></DashboardLayout>} />
                <Route path="/recruiter/candidates" element={<DashboardLayout role="recruiter"><Candidates /></DashboardLayout>} />

              </Routes>
              <Footer />
            </div>
          </Router>
        </ToastProvider>
      </AuthProvider>
    </MockDataProvider>
  );
}

export default App;

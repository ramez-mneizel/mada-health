import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { ThemeProvider, createTheme, CssBaseline } from "@mui/material";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { AppointmentProvider } from "./context/AppointmentContext";

import Navbar        from "./components/Navbar";
import Footer        from "./components/Footer";
import LandingPage   from "./pages/LandingPage";
import AboutPage     from "./pages/AboutPage";
import ServicesPage  from "./pages/ServicesPage";
import ContactPage   from "./pages/ContactPage";
import LoginPage     from "./pages/LoginPage";
import RegisterPage  from "./pages/RegisterPage";
import UserDashboard from "./pages/UserDashboard";
import AdminDashboard from "./pages/AdminDashboard";

// ── Theme ──────────────────────────────────────────────────
const theme = createTheme({
  direction: "rtl",
  typography: { fontFamily: "'Tajawal', sans-serif" },
  palette: {
    primary:    { main: "#0369a1", light: "#0ea5e9", dark: "#0c4a6e" },
    secondary:  { main: "#10b981", light: "#34d399", dark: "#065f46" },
    background: { default: "#f8fafc" },
  },
  shape: { borderRadius: 12 },
  components: {
    MuiButton:    { styleOverrides: { root: { textTransform: "none", fontWeight: 700, fontFamily: "'Tajawal', sans-serif" } } },
    MuiTextField: { styleOverrides: { root: { "& label": { fontFamily: "'Tajawal', sans-serif" } } } },
  },
});

// ── Protected Route ────────────────────────────────────────
function ProtectedRoute({ children, role }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (role && user.role !== role) return <Navigate to="/" replace />;
  return children;
}

// ── Shell: Navbar + Routes + Footer ───────────────────────
function AppShell() {
  const { user } = useAuth();

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/"          element={<LandingPage />} />
        <Route path="/about"     element={<AboutPage />} />
        <Route path="/services"  element={<ServicesPage />} />
        <Route path="/contact"   element={<ContactPage />} />
        <Route path="/login"     element={user ? <Navigate to="/" /> : <LoginPage />} />
        <Route path="/register"  element={user ? <Navigate to="/" /> : <RegisterPage />} />
        <Route path="/dashboard" element={<ProtectedRoute role="user"><UserDashboard /></ProtectedRoute>} />
        <Route path="/admin"     element={<ProtectedRoute role="admin"><AdminDashboard /></ProtectedRoute>} />
        <Route path="*"          element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
    </>
  );
}

// ── Root ───────────────────────────────────────────────────
export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      
<style>{`
  * { box-sizing: border-box; }
  body { direction: rtl; margin: 0; background: #f8fafc; }
  ::-webkit-scrollbar { width: 6px; }
  ::-webkit-scrollbar-thumb { background: #0ea5e9; border-radius: 99px; }
`}</style>



      <BrowserRouter>
        <AuthProvider>
          <AppointmentProvider>
            <AppShell />
          </AppointmentProvider>
        </AuthProvider>
      </BrowserRouter>
    </ThemeProvider>
  );
}
import { useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import { AuthProvider, useAuth } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import { ScrollProgress, BackToTop } from "./components/MotionPrimitives";

// Public Pages
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";

// User Pages
import UserDashboard from "./pages/user/Dashboard";
import UserAwards from "./pages/user/Awards";
import MyNominations from "./pages/user/MyNominations";

// Admin Pages
import AdminDashboard from "./pages/admin/Dashboard";
import AdminAwards from "./pages/admin/Awards";
import AdminNominations from "./pages/admin/Nominations";
import AdminUsers from "./pages/admin/Users";

function DashboardRedirect() {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return (
    <Navigate
      to={
        user?.role === "admin"
          ? "/admin/dashboard"
          : "/user/dashboard"
      }
      replace
    />
  );
}

function AppRoutes() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Common Dashboard Redirect */}
      <Route path="/dashboard" element={<DashboardRedirect />} />

      {/* User Routes */}
      <Route element={<ProtectedRoute allowedRole="user" />}>
        <Route
          path="/user/dashboard"
          element={<UserDashboard />}
        />

        <Route
          path="/user/awards"
          element={<UserAwards />}
        />

        <Route
          path="/user/nominations"
          element={<MyNominations />}
        />
      </Route>

      {/* Admin Routes */}
      <Route element={<ProtectedRoute allowedRole="admin" />}>
        <Route
          path="/admin/dashboard"
          element={<AdminDashboard />}
        />

        <Route
          path="/admin/awards"
          element={<AdminAwards />}
        />

        <Route
          path="/admin/nominations"
          element={<AdminNominations />}
        />

        <Route
          path="/admin/users"
          element={<AdminUsers />}
        />
      </Route>

      {/* Unknown Routes */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace("#", "");
      const timer = setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 120);
      return () => clearTimeout(timer);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname, hash]);

  return null;
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <ScrollProgress />
        <ScrollToTop />
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3600,
            style: {
              borderRadius: "14px",
              background: "#0f172a",
              color: "#f8fafc",
              border: "1px solid rgba(255,255,255,0.12)",
              boxShadow: "0 18px 40px -12px rgba(15, 23, 42, 0.35)",
              padding: "12px 16px",
              fontSize: "14px",
            },
          }}
        />
        <AppRoutes />
        <BackToTop />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;

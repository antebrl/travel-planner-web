import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { HomePage } from "./pages/home/HomePage.tsx";
import { LoginPage } from "./pages/auth/LoginPage";
import { RegisterPage } from "@/pages/auth/RegisterPage.tsx";
import { useAuth } from "@/providers/AuthProvider.tsx";

export const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/home" replace />} index />
      <Route
        path="/home"
        element={
          <AuthRequired>
            <HomePage />
          </AuthRequired>
        }
      />
      <Route path="/auth/login" element={<LoginPage />} />
      <Route path="/auth/register" element={<RegisterPage />} />
    </Routes>
  );
};

const AuthRequired = ({ children }: { children: React.ReactNode }) => {
  const { isLoggedIn } = useAuth();
  const loginPage = "/auth/login";
  const { pathname, search } = useLocation();

  if (!isLoggedIn) {
    return <Navigate to={`${loginPage}?redirect=${pathname}${search}`} />;
  }
  return <>{children}</>;
};

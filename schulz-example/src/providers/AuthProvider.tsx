import React from "react";
import { useNavigate } from "react-router-dom";
import { AxiosError } from "axios";
import { useNoAuthApiClient } from "@/adapter/api/useNoAuthApiClient.ts";

export type LoginData = {
  email: string;
  password: string;
};
export type RegisterData = {
  vorname: string;
  nachname: string;
  email: string;
  password: string;
};
export type User = Record<string, unknown>;

export type ValidationErrorDetail = {
  code: string;
  minimum?: number;
  type: string;
  inclusive?: boolean;
  exact?: boolean;
  message: string;
  path: string[];
};

export class ValidationError extends Error {
  public errors: ValidationErrorDetail[];

  constructor(errors: ValidationErrorDetail[]) {
    super("Validation Error");
    this.name = "ValidationError";
    this.errors = errors;
  }
}

type AuthContext = {
  user: User | null;
  accessToken: string | null;
  isLoggedIn: boolean;
  actions: {
    logout: () => void;
    login: (loginData: LoginData) => Promise<void>;
    register: (loginData: RegisterData) => Promise<void>;
  };
};

const authContext = React.createContext<AuthContext | null>(null);

const isTokenExpired = (token: string): boolean => {
  try {
    const payload = JSON.parse(atob(token.split(".")[1]));
    const expirationTime = payload.exp * 1000; // Convert to milliseconds
    return Date.now() >= expirationTime;
  } catch (error) {
    console.error("Error checking token expiration:", error);
    return true; // If we can't decode the token, consider it expired
  }
};

export const AuthProvider = ({
  children,
  accessToken,
  setAccessToken,
}: {
  children: React.ReactNode;
  accessToken: string | null;
  setAccessToken: (accessToken: string | null) => void;
}) => {
  const navigate = useNavigate();
  const authApi = useNoAuthApiClient();

  // Check token expiration whenever accessToken changes
  React.useEffect(() => {
    if (accessToken && isTokenExpired(accessToken)) {
      setAccessToken(null);
      navigate("/auth/login");
    }
  }, [accessToken, navigate, setAccessToken]);

  const onLogin = async (loginData: LoginData) => {
    try {
      const response = await authApi.postAuthLogin({
        email: loginData.email,
        password: loginData.password,
      });

      if (response.data.accessToken) {
        setAccessToken(response.data.accessToken);
        navigate("/");
      } else {
        throw new Error(
          "Authentication successful but no access token received."
        );
      }
    } catch (error) {
      console.error("Login API error:", error);
      if (error instanceof AxiosError && error.response?.data?.errors) {
        if (
          Array.isArray(error.response.data.errors) &&
          error.response.data.errors.every(
            (err: unknown) => typeof err === "string"
          )
        ) {
          throw new Error(error.response.data.errors.join("\n"));
        }
        throw new ValidationError(error.response.data.errors);
      }
      throw new Error("Authentication failed. Please check your credentials.");
    }
  };

  const onLogout = () => {
    setAccessToken(null);
    navigate("/auth/login");
  };

  const onRegister = async (registerData: RegisterData) => {
    try {
      await authApi.postAuthRegister({
        email: registerData.email,
        password: registerData.password,
        firstName: registerData.vorname,
        lastName: registerData.nachname,
      });

      const loginData: LoginData = {
        email: registerData.email,
        password: registerData.password,
      };
      await onLogin(loginData);
    } catch (error) {
      console.error("Registration API error:", error);
      if (error instanceof AxiosError && error.response?.data?.errors) {
        if (
          Array.isArray(error.response.data.errors) &&
          error.response.data.errors.every(
            (err: unknown) => typeof err === "string"
          )
        ) {
          throw new Error(error.response.data.errors.join("\n"));
        }
        throw new ValidationError(error.response.data.errors);
      }
      throw new Error("Registration failed. Please try again.");
    }
  };

  const user = accessToken ? JSON.parse(atob(accessToken.split(".")[1])) : null;
  return (
    <authContext.Provider
      value={{
        user,
        accessToken,
        isLoggedIn: !!user,
        actions: {
          logout: onLogout,
          login: onLogin,
          register: onRegister,
        },
      }}
    >
      {children}
    </authContext.Provider>
  );
};

export const useAuth = () => {
  const context = React.useContext(authContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { AuthProvider, useAuth, ValidationError } from "./AuthProvider";
import { BrowserRouter } from "react-router-dom";
import { AxiosError, AxiosRequestHeaders, AxiosResponseHeaders } from "axios";
import { useState } from "react";

// Create a mock for useNavigate
const navigateMock = vi.fn();

// Mock the useNavigate hook
vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual("react-router-dom");
  return {
    ...actual,
    useNavigate: () => navigateMock,
  };
});

// Create mock functions for the API methods
const postAuthLoginMock = vi.fn();
const postAuthRegisterMock = vi.fn();

// Mock the useAuthApiClient hook with direct function mocks
vi.mock("@/adapter/api/useAuthApiClient", () => ({
  useAuthApiClient: () => ({
    postAuthLogin: postAuthLoginMock,
    postAuthRegister: postAuthRegisterMock,
  }),
}));

// Helper component to test the useAuth hook
// We need to catch errors during testing to prevent unhandled rejections
const AuthConsumer = ({
  onLoginError,
  onRegisterError,
}: {
  onLoginError?: (e: Error | ValidationError) => void;
  onRegisterError?: (e: Error | ValidationError) => void;
}) => {
  const auth = useAuth();

  // Wrap login in try/catch to avoid unhandled rejection
  const handleLogin = async () => {
    try {
      await auth.actions.login({
        email: "test@example.com",
        password: "password",
      });
    } catch (error) {
      onLoginError?.(error as Error | ValidationError);
    }
  };

  // Wrap register in try/catch to avoid unhandled rejection
  const handleRegister = async () => {
    try {
      await auth.actions.register({
        email: "test@example.com",
        password: "password",
        vorname: "Test",
        nachname: "User",
      });
    } catch (error) {
      onRegisterError?.(error as Error | ValidationError);
    }
  };

  return (
    <div>
      <div data-testid="user">{JSON.stringify(auth.user)}</div>
      <div data-testid="isLoggedIn">{String(auth.isLoggedIn)}</div>
      <button onClick={auth.actions.logout} data-testid="logout-btn">
        Logout
      </button>
      <button onClick={handleLogin} data-testid="login-btn">
        Login
      </button>
      <button onClick={handleRegister} data-testid="register-btn">
        Register
      </button>
    </div>
  );
};

const ProvidedAuthWrapper = ({
  children,
  initialAccessToken = null,
}: {
  children: React.ReactNode;
  initialAccessToken?: string | null;
}) => {
  const [accessToken, setAccessToken] = useState<string | null>(
    initialAccessToken
  );

  return (
    <BrowserRouter>
      <AuthProvider accessToken={accessToken} setAccessToken={setAccessToken}>
        {children}
      </AuthProvider>
    </BrowserRouter>
  );
};

const renderWithProvider = (initialAccessToken = null) => {
  return render(
    <ProvidedAuthWrapper initialAccessToken={initialAccessToken}>
      <AuthConsumer />
    </ProvidedAuthWrapper>
  );
};

describe("AuthProvider", () => {
  beforeEach(() => {
    // Reset mocks
    vi.resetAllMocks();
  });

  it("should render children and provide auth context", () => {
    renderWithProvider();
    expect(screen.getByTestId("user")).toHaveTextContent("null");
    expect(screen.getByTestId("isLoggedIn")).toHaveTextContent("false");
  });

  it("should handle login successfully", async () => {
    // Setup successful login response
    const user = { id: "1", email: "test@example.com" };
    const token = `header.${btoa(JSON.stringify(user))}.signature`;

    postAuthLoginMock.mockResolvedValue({
      data: { accessToken: token },
    });

    renderWithProvider();
    expect(screen.getByTestId("user")).toHaveTextContent("null");
    expect(screen.getByTestId("isLoggedIn")).toHaveTextContent("false");

    // Trigger login
    await userEvent.click(screen.getByTestId("login-btn"));

    // Verify API was called with correct data
    expect(postAuthLoginMock).toHaveBeenCalledWith({
      email: "test@example.com",
      password: "password",
    });

    // Verify navigation
    expect(navigateMock).toHaveBeenCalledWith("/");

    // Check if the component updated with new user info
    await waitFor(() => {
      expect(screen.getByTestId("user")).toHaveTextContent(
        JSON.stringify(user)
      );
      expect(screen.getByTestId("isLoggedIn")).toHaveTextContent("true");
    });
  });

  it("should handle login validation errors", async () => {
    // Setup validation error response
    const errors = [
      {
        code: "invalid_string",
        type: "string",
        message: "Invalid email",
        path: ["email"],
      },
    ];

    const axiosError = new AxiosError();
    axiosError.response = {
      data: { errors },
      status: 400,
      statusText: "Bad Request",
      headers: {} as AxiosResponseHeaders,
      config: { headers: {} as AxiosRequestHeaders },
    };

    // Setup the login to fail with a validation error
    postAuthLoginMock.mockRejectedValue(axiosError);

    const onLoginErrorMock = vi.fn();

    // Enhance the AuthConsumer component
    const TestConsumerWithErrorHandler = () => (
      <AuthConsumer onLoginError={onLoginErrorMock} />
    );

    render(
      <ProvidedAuthWrapper>
        <TestConsumerWithErrorHandler />
      </ProvidedAuthWrapper>
    );

    expect(screen.getByTestId("user")).toHaveTextContent("null");
    expect(screen.getByTestId("isLoggedIn")).toHaveTextContent("false");

    // Trigger login
    await userEvent.click(screen.getByTestId("login-btn"));

    // Wait for any async operations to complete
    await waitFor(() => {
      // Verify API was called with the correct data
      expect(postAuthLoginMock).toHaveBeenCalledWith({
        email: "test@example.com",
        password: "password",
      });

      // Verify error handler was called
      expect(onLoginErrorMock).toHaveBeenCalled();
    });

    // Verify no navigation occurred
    expect(navigateMock).not.toHaveBeenCalled();

    expect(screen.getByTestId("user")).toHaveTextContent("null");
    expect(screen.getByTestId("isLoggedIn")).toHaveTextContent("false");
  });

  it("should handle logout", async () => {
    // Setup initial state with mock token and user
    const user = { id: "1", email: "test@example.com" };
    const token = `header.${btoa(JSON.stringify(user))}.signature`;

    // Render with initial token
    render(
      <ProvidedAuthWrapper initialAccessToken={token}>
        <AuthConsumer />
      </ProvidedAuthWrapper>
    );

    // Verify user is logged in initially
    expect(screen.getByTestId("isLoggedIn")).toHaveTextContent("true");

    // Trigger logout
    await userEvent.click(screen.getByTestId("logout-btn"));

    // Verify navigation to login page
    expect(navigateMock).toHaveBeenCalledWith("/auth/login");

    // Verify user is logged out
    await waitFor(() => {
      expect(screen.getByTestId("isLoggedIn")).toHaveTextContent("false");
    });
  });

  it("should handle registration", async () => {
    // Setup successful registration
    postAuthRegisterMock.mockResolvedValue({});

    // Setup successful login after registration
    const user = { id: "1", email: "test@example.com" };
    const token = `header.${btoa(JSON.stringify(user))}.signature`;

    postAuthLoginMock.mockResolvedValue({
      data: { accessToken: token },
    });

    renderWithProvider();
    expect(screen.getByTestId("user")).toHaveTextContent("null");
    expect(screen.getByTestId("isLoggedIn")).toHaveTextContent("false");

    // Trigger registration
    await userEvent.click(screen.getByTestId("register-btn"));

    // Verify registration API was called with correct data
    expect(postAuthRegisterMock).toHaveBeenCalledWith({
      email: "test@example.com",
      password: "password",
      firstName: "Test",
      lastName: "User",
    });

    // Verify login was called after registration
    expect(postAuthLoginMock).toHaveBeenCalledWith({
      email: "test@example.com",
      password: "password",
    });

    // Verify navigation
    expect(navigateMock).toHaveBeenCalledWith("/");

    // Check user is logged in
    await waitFor(() => {
      expect(screen.getByTestId("user")).toHaveTextContent(
        JSON.stringify(user)
      );
      expect(screen.getByTestId("isLoggedIn")).toHaveTextContent("true");
    });
  });

  it("should handle token expiration", async () => {
    // Create an expired token (expiration time in the past)
    const user = { id: "1", email: "test@example.com" };
    const payload = { ...user, exp: Math.floor(Date.now() / 1000) - 3600 }; // expired 1 hour ago
    const token = `header.${btoa(JSON.stringify(payload))}.signature`;

    // Render with expired token
    render(
      <ProvidedAuthWrapper initialAccessToken={token}>
        <AuthConsumer />
      </ProvidedAuthWrapper>
    );

    // Wait for the token expiration logic to run
    await waitFor(() => {
      // Verify navigation to login page due to expired token
      expect(navigateMock).toHaveBeenCalledWith("/auth/login");
    });
  });
});

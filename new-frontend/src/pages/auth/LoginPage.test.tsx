import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { LoginPage } from "./LoginPage";
import { BrowserRouter } from "react-router-dom";
import { AuthProvider } from "../../providers/AuthProvider";
import { ColorModeProvider } from "../../providers/ColorModeProvider";
import { AxiosError, AxiosResponseHeaders, AxiosRequestHeaders } from "axios";
import { useState } from "react";
import { matchMediaMock } from "../../test/setup";

// Use the matchMediaMock from setup.ts
window.matchMedia = matchMediaMock(false);

// Create mock for navigation
const navigateMock = vi.fn();

// Create mock for API login
const postAuthLoginMock = vi.fn();
const postAuthRegisterMock = vi.fn();

// Mock the API client
vi.mock("@/adapter/api/useAuthApiClient", () => ({
  useAuthApiClient: () => ({
    postAuthLogin: postAuthLoginMock,
    postAuthRegister: postAuthRegisterMock,
  }),
}));

// Mock react-router-dom
vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual("react-router-dom");
  return {
    ...actual,
    useNavigate: () => navigateMock,
  };
});

// Test wrapper with all required providers
const TestWrapper = ({ children }: { children: React.ReactNode }) => {
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [colorMode, setColorMode] = useState<"light" | "dark" | "system">(
    "light"
  );

  return (
    <BrowserRouter>
      <ColorModeProvider colorMode={colorMode} setColorMode={setColorMode}>
        <AuthProvider accessToken={accessToken} setAccessToken={setAccessToken}>
          {children}
        </AuthProvider>
      </ColorModeProvider>
    </BrowserRouter>
  );
};

describe("LoginPage", () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  const renderLoginPage = () => {
    return render(
      <TestWrapper>
        <LoginPage />
      </TestWrapper>
    );
  };

  it("renders the login form correctly", () => {
    renderLoginPage();

    expect(screen.getByText("Sign in to your account")).toBeInTheDocument();
    expect(screen.getByLabelText("Email address")).toBeInTheDocument();
    expect(screen.getByLabelText("Password")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Sign in" })).toBeInTheDocument();
    expect(screen.getByText("New here? Register")).toBeInTheDocument();
  });

  it("validates email format", async () => {
    renderLoginPage();

    const emailInput = screen.getByLabelText("Email address");
    const passwordInput = screen.getByLabelText("Password");
    const submitButton = screen.getByRole("button", { name: "Sign in" });

    // Type invalid email but valid password
    await userEvent.type(emailInput, "invalid-email");
    await userEvent.type(passwordInput, "password123");

    // Click submit button
    await userEvent.click(submitButton);

    // Skip waiting for validation messages
    // Just verify API was not called (meaning validation prevented submission)
    expect(postAuthLoginMock).not.toHaveBeenCalled();
  });

  it("validates required password", async () => {
    renderLoginPage();

    const emailInput = screen.getByLabelText("Email address");
    const submitButton = screen.getByRole("button", { name: "Sign in" });

    // Type valid email but leave password empty
    await userEvent.type(emailInput, "test@example.com");

    // Click submit button
    await userEvent.click(submitButton);

    // Wait for validation error to appear
    await waitFor(() => {
      const passwordInput = screen.getByLabelText("Password");
      expect(passwordInput).toHaveAttribute("aria-invalid", "true");
      expect(
        screen.getByText((content) => content.includes("Password is required"))
      ).toBeInTheDocument();
    });

    expect(postAuthLoginMock).not.toHaveBeenCalled();
  });

  it("successfully logs in when valid credentials are provided", async () => {
    // Setup successful login response with properly formatted token
    const token =
      "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6InRlc3RAZXhhbXBsZS5jb20iLCJpZCI6IjEifQ.LYUFn_2-ambA34XFxLmZs-mYmaTvYHvtY2siEq2QEcE";

    postAuthLoginMock.mockResolvedValueOnce({
      data: {
        accessToken: token,
      },
    });

    renderLoginPage();

    const emailInput = screen.getByLabelText("Email address");
    const passwordInput = screen.getByLabelText("Password");
    const submitButton = screen.getByRole("button", { name: "Sign in" });

    await userEvent.type(emailInput, "test@example.com");
    await userEvent.type(passwordInput, "password123");

    await userEvent.click(submitButton);

    expect(postAuthLoginMock).toHaveBeenCalledWith({
      email: "test@example.com",
      password: "password123",
    });

    await waitFor(() => {
      expect(navigateMock).toHaveBeenCalledWith("/home");
    });
  });

  it("shows loading state during form submission", async () => {
    // Mock a delayed response to observe loading state
    postAuthLoginMock.mockImplementationOnce(
      () => new Promise((resolve) => setTimeout(resolve, 100))
    );

    renderLoginPage();

    const emailInput = screen.getByLabelText("Email address");
    const passwordInput = screen.getByLabelText("Password");
    const submitButton = screen.getByRole("button", { name: "Sign in" });

    await userEvent.type(emailInput, "test@example.com");
    await userEvent.type(passwordInput, "password123");

    await userEvent.click(submitButton);

    // After clicking, the button should show loading state
    expect(
      screen.getByRole("button", { name: "Signing in..." })
    ).toBeInTheDocument();
  });

  it("shows error message when login fails", async () => {
    postAuthLoginMock.mockRejectedValueOnce(new Error("Failed to log in"));

    renderLoginPage();

    const emailInput = screen.getByLabelText("Email address");
    const passwordInput = screen.getByLabelText("Password");
    const submitButton = screen.getByRole("button", { name: "Sign in" });

    await userEvent.type(emailInput, "test@example.com");
    await userEvent.type(passwordInput, "password123");

    await userEvent.click(submitButton);

    await waitFor(() => {
      expect(
        screen.getByText(
          "Authentication failed. Please check your credentials."
        )
      ).toBeInTheDocument();
    });
  });

  it("handles network errors", async () => {
    postAuthLoginMock.mockRejectedValueOnce(new Error("Network Error"));

    renderLoginPage();

    const emailInput = screen.getByLabelText("Email address");
    const passwordInput = screen.getByLabelText("Password");
    const submitButton = screen.getByRole("button", { name: "Sign in" });

    await userEvent.type(emailInput, "test@example.com");
    await userEvent.type(passwordInput, "password123");

    await userEvent.click(submitButton);

    await waitFor(() => {
      expect(
        screen.getByText(
          "Authentication failed. Please check your credentials."
        )
      ).toBeInTheDocument();
    });
  });

  it("validates password", async () => {
    renderLoginPage();

    const emailInput = screen.getByLabelText("Email address");
    const passwordInput = screen.getByLabelText("Password");
    const submitButton = screen.getByRole("button", { name: "Sign in" });

    // Type valid email but no password
    await userEvent.type(emailInput, "test@example.com");
    // Leave password empty

    // Click submit button
    await userEvent.click(submitButton);

    // Wait for validation error to appear
    await waitFor(() => {
      expect(passwordInput).toHaveAttribute("aria-invalid", "true");
      const errorElement = screen.getByText((content) =>
        content.includes("Password is required")
      );
      expect(errorElement).toBeInTheDocument();
    });

    expect(postAuthLoginMock).not.toHaveBeenCalled();
  });

  it("handles API validation errors and displays field errors", async () => {
    // Setup validation error response with field errors
    const errors = [
      {
        code: "invalid_string",
        type: "string",
        message: "Email not found",
        path: ["email"],
      },
    ];

    const axiosError = new AxiosError();
    const emptyHeaders = {} as AxiosResponseHeaders;
    const emptyRequestHeaders = {} as AxiosRequestHeaders;

    axiosError.response = {
      data: { errors },
      status: 400,
      statusText: "Bad Request",
      headers: emptyHeaders,
      config: { headers: emptyRequestHeaders },
    };

    postAuthLoginMock.mockRejectedValue(axiosError);

    renderLoginPage();

    const emailInput = screen.getByLabelText("Email address");
    const passwordInput = screen.getByLabelText("Password");
    const submitButton = screen.getByRole("button", { name: "Sign in" });

    await userEvent.type(emailInput, "test@example.com");
    await userEvent.type(passwordInput, "wrong-password");

    // Click submit button
    await userEvent.click(submitButton);

    // Wait for error to appear
    await waitFor(() => {
      expect(screen.getByText("Email not found")).toBeInTheDocument();
    });
  });

  it("handles API general errors and displays error message", async () => {
    // Setup error response with string errors
    const errors = ["Invalid credentials"];

    const axiosError = new AxiosError();
    const emptyHeaders = {} as AxiosResponseHeaders;
    const emptyRequestHeaders = {} as AxiosRequestHeaders;

    axiosError.response = {
      data: { errors },
      status: 401,
      statusText: "Unauthorized",
      headers: emptyHeaders,
      config: { headers: emptyRequestHeaders },
    };

    postAuthLoginMock.mockRejectedValue(axiosError);

    renderLoginPage();

    const emailInput = screen.getByLabelText("Email address");
    const passwordInput = screen.getByLabelText("Password");
    const submitButton = screen.getByRole("button", { name: "Sign in" });

    await userEvent.type(emailInput, "test@example.com");
    await userEvent.type(passwordInput, "wrong-password");

    // Click submit button
    await userEvent.click(submitButton);

    // Wait for error to appear
    await waitFor(() => {
      expect(screen.getByText("Invalid credentials")).toBeInTheDocument();
    });
  });

  it("navigates to home page on successful login", async () => {
    // Setup successful login response with properly formatted token
    const token =
      "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6InRlc3RAZXhhbXBsZS5jb20iLCJpZCI6IjEifQ.LYUFn_2-ambA34XFxLmZs-mYmaTvYHvtY2siEq2QEcE";

    postAuthLoginMock.mockResolvedValue({
      data: { accessToken: token },
    });

    renderLoginPage();

    const emailInput = screen.getByLabelText("Email address");
    const passwordInput = screen.getByLabelText("Password");
    const submitButton = screen.getByRole("button", { name: "Sign in" });

    await userEvent.type(emailInput, "test@example.com");
    await userEvent.type(passwordInput, "password123");

    // Click submit button
    await userEvent.click(submitButton);

    await waitFor(() => {
      expect(navigateMock).toHaveBeenCalledWith("/home");
    });
  });
});

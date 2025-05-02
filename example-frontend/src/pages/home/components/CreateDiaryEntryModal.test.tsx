import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CreateDiaryEntryModal } from "./CreateDiaryEntryModal";
import { vi } from "vitest";

// Mock the API client used by TagCreateSelect
vi.mock("../../../adapter/api/useApiClient", () => ({
  useApiClient: () => ({
    getTags: vi.fn().mockResolvedValue({
      status: 200,
      data: [
        { id: "1", name: "Work" },
        { id: "2", name: "Personal" },
        { id: "3", name: "Important" },
      ],
    }),
  }),
}));

describe("CreateDiaryEntryModal", () => {
  const mockOnClose = vi.fn();
  const mockOnSubmit = vi.fn();

  beforeEach(() => {
    mockOnClose.mockClear();
    mockOnSubmit.mockClear();
    vi.clearAllMocks();
  });

  test("renders correctly with empty form when creating new entry", async () => {
    render(
      <CreateDiaryEntryModal
        initialValues={null}
        isOpen={true}
        onClose={mockOnClose}
        onSubmit={mockOnSubmit}
      />
    );

    expect(screen.getByText("Tagebucheintrag erstellen")).toBeInTheDocument();
    expect(screen.getByText("Titel")).toBeInTheDocument();
    expect(screen.getByText("Inhalt")).toBeInTheDocument();
    expect(screen.getByText("Tags")).toBeInTheDocument();
    expect(screen.getByText("Eintrag erstellen")).toBeInTheDocument();
  });

  test("renders correctly with provided values when editing entry", async () => {
    const initialValues = {
      title: "Test Title",
      content: "Test Content",
      tags: [{ id: "1", name: "Work" }],
    };

    render(
      <CreateDiaryEntryModal
        initialValues={initialValues}
        isOpen={true}
        onClose={mockOnClose}
        onSubmit={mockOnSubmit}
      />
    );

    expect(screen.getByText("Tagebucheintrag bearbeiten")).toBeInTheDocument();
    expect(screen.getByDisplayValue("Test Title")).toBeInTheDocument();
    expect(screen.getByDisplayValue("Test Content")).toBeInTheDocument();
    // Verify the tag is displayed
    expect(screen.getByText("Work")).toBeInTheDocument();
    expect(screen.getByText("Eintrag bearbeiten")).toBeInTheDocument();
  });

  test("calls onClose when dialog is closed", async () => {
    render(
      <CreateDiaryEntryModal
        initialValues={null}
        isOpen={true}
        onClose={mockOnClose}
        onSubmit={mockOnSubmit}
      />
    );

    // Find and click the close button that contains "Close" in the sr-only span
    const closeButton = screen.getByRole("button", {
      name: "Close",
    });

    fireEvent.click(closeButton);
    expect(mockOnClose).toHaveBeenCalled();
  });

  test("submits form with entered values", async () => {
    const user = userEvent.setup();

    render(
      <CreateDiaryEntryModal
        initialValues={null}
        isOpen={true}
        onClose={mockOnClose}
        onSubmit={mockOnSubmit}
      />
    );

    // Fill in the form
    await user.type(screen.getByPlaceholderText("Titel eingeben"), "New Title");
    await user.type(
      screen.getByPlaceholderText("Inhalt eingeben"),
      "New Content"
    );

    // Submit the form
    await user.click(screen.getByText("Eintrag erstellen"));

    // Check if onSubmit was called with the correct values
    await waitFor(() => {
      expect(mockOnSubmit).toHaveBeenCalledWith({
        title: "New Title",
        content: "New Content",
        tags: [],
      });
    });
  });

  test("validates form fields", async () => {
    const user = userEvent.setup();

    render(
      <CreateDiaryEntryModal
        initialValues={null}
        isOpen={true}
        onClose={mockOnClose}
        onSubmit={mockOnSubmit}
      />
    );

    // Submit without filling any fields
    await user.click(screen.getByText("Eintrag erstellen"));

    // Check for validation messages
    await waitFor(() => {
      expect(screen.getByText("Titel ist erforderlich")).toBeInTheDocument();
      expect(screen.getByText("Inhalt ist erforderlich")).toBeInTheDocument();
    });

    // onSubmit should not be called
    expect(mockOnSubmit).not.toHaveBeenCalled();
  });
});

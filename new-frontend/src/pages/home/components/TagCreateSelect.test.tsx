import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { TagCreateSelect, TagOption } from "./TagCreateSelect";
import { vi } from "vitest";

// Mock the API client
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

describe("TagCreateSelect", () => {
  const mockOnTagsChange = vi.fn();

  const initialTags: TagOption[] = [{ id: "1", label: "Work", value: "Work" }];

  beforeEach(() => {
    mockOnTagsChange.mockClear();
    vi.clearAllMocks();
  });

  test("renders with initially selected tags", async () => {
    render(
      <TagCreateSelect
        selectedTags={initialTags}
        onTagsChange={mockOnTagsChange}
      />
    );

    // Use waitFor for the expect calls to handle async updates
    await waitFor(() => {
      // Check if the selected tag is displayed
      expect(screen.getByText("Work")).toBeInTheDocument();
    });

    await waitFor(() => {
      // Check if the input is present
      expect(
        screen.getByPlaceholderText("Tag suchen oder erstellen...")
      ).toBeInTheDocument();
    });
  });

  test("allows removing a selected tag", async () => {
    const user = userEvent.setup();

    render(
      <TagCreateSelect
        selectedTags={initialTags}
        onTagsChange={mockOnTagsChange}
      />
    );

    // Find and click the remove button (X icon)
    const removeButton = screen.getByRole("button", {
      name: "", // The X icon has no text
    });

    // Use userEvent instead of fireEvent
    await user.click(removeButton);

    // Wrap the expectation in waitFor
    await waitFor(() => {
      // Check if onTagsChange was called with empty array
      expect(mockOnTagsChange).toHaveBeenCalledWith([]);
    });
  });

  test("allows creating a new tag", async () => {
    const user = userEvent.setup();

    render(
      <TagCreateSelect selectedTags={[]} onTagsChange={mockOnTagsChange} />
    );

    // Type a new tag name
    const input = screen.getByPlaceholderText("Tag suchen oder erstellen...");
    await user.type(input, "NewTag");

    // Wait for the create button to appear with the new tag name
    const createButton = await waitFor(() => {
      return screen.getByRole("button", {
        name: /NewTag/i,
      });
    });

    // Click the create button
    await user.click(createButton);

    // Wrap the expectation in waitFor
    await waitFor(() => {
      // Verify onTagsChange was called with the new tag
      expect(mockOnTagsChange).toHaveBeenCalledWith([
        expect.objectContaining({
          label: "NewTag",
          value: "NewTag",
        }),
      ]);
    });
  });

  test("doesn't create empty tags", async () => {
    const user = userEvent.setup();

    render(
      <TagCreateSelect selectedTags={[]} onTagsChange={mockOnTagsChange} />
    );

    // Type only spaces
    const input = screen.getByPlaceholderText("Tag suchen oder erstellen...");
    await user.clear(input);
    await user.type(input, "   ");

    // Wait for the create button to appear (even for empty input)
    const createButton = await waitFor(() => {
      // Find button containing the word "erstellen"
      return screen.getByText((content) => {
        return content.includes("erstellen");
      });
    });

    // Click the create button
    await user.click(createButton);

    // Wrap the expectation in waitFor
    await waitFor(() => {
      // Verify onTagsChange was NOT called (empty tags shouldn't be created)
      expect(mockOnTagsChange).not.toHaveBeenCalled();
    });
  });
});

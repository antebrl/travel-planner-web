import { render, screen, fireEvent } from "@testing-library/react";
import { DiaryEntryTable } from "./DiaryEntryTable";
import { vi } from "vitest";
import { DiaryEntry } from "../../../adapter/api/__generated";

describe("DiaryEntryTable", () => {
  const mockOnClickDeleteEntry = vi.fn();
  const mockOnClickUpdateEntry = vi.fn();

  const mockDiaryEntries: DiaryEntry[] = [
    {
      id: "1",
      title: "Test Entry 1",
      content: "Content for test entry 1",
      createdAt: "2023-01-01T10:00:00Z",
      updatedAt: "2023-01-01T10:00:00Z",
      diaryEntryToTags: [
        {
          name: "Work",
          diaryEntryId: "1",
          tagId: "101",
          tag: {
            id: "101",
            name: "Work",
            createdAt: "2023-01-01T00:00:00Z",
            updatedAt: "2023-01-01T00:00:00Z",
          },
        },
        {
          name: "Important",
          diaryEntryId: "1",
          tagId: "102",
          tag: {
            id: "102",
            name: "Important",
            createdAt: "2023-01-01T00:00:00Z",
            updatedAt: "2023-01-01T00:00:00Z",
          },
        },
      ],
    },
    {
      id: "2",
      title: "Test Entry 2",
      content: "Content for test entry 2",
      createdAt: "2023-01-02T14:30:00Z",
      updatedAt: "2023-01-02T14:30:00Z",
      diaryEntryToTags: [
        {
          name: "Personal",
          diaryEntryId: "2",
          tagId: "103",
          tag: {
            id: "103",
            name: "Personal",
            createdAt: "2023-01-01T00:00:00Z",
            updatedAt: "2023-01-01T00:00:00Z",
          },
        },
      ],
    },
  ];

  beforeEach(() => {
    mockOnClickDeleteEntry.mockClear();
    mockOnClickUpdateEntry.mockClear();
  });

  test("renders table with correct headers", () => {
    render(
      <DiaryEntryTable
        data={mockDiaryEntries}
        onClickDeleteEntry={mockOnClickDeleteEntry}
        onClickUpdateEntry={mockOnClickUpdateEntry}
      />
    );

    expect(screen.getByText("Titel")).toBeInTheDocument();
    expect(screen.getByText("Inhalt")).toBeInTheDocument();
    expect(screen.getByText("Tags")).toBeInTheDocument();
    expect(screen.getByText("Erstelldatum")).toBeInTheDocument();
    expect(screen.getByText("Aktionen")).toBeInTheDocument();
  });

  test("renders diary entries correctly", () => {
    render(
      <DiaryEntryTable
        data={mockDiaryEntries}
        onClickDeleteEntry={mockOnClickDeleteEntry}
        onClickUpdateEntry={mockOnClickUpdateEntry}
      />
    );

    // Check entry titles
    expect(screen.getByText("Test Entry 1")).toBeInTheDocument();
    expect(screen.getByText("Test Entry 2")).toBeInTheDocument();

    // Check entry content
    expect(screen.getByText("Content for test entry 1")).toBeInTheDocument();
    expect(screen.getByText("Content for test entry 2")).toBeInTheDocument();

    // Check formatted dates
    expect(screen.getByText("01.01.2023")).toBeInTheDocument();
    expect(screen.getByText("02.01.2023")).toBeInTheDocument();

    // Check tags
    expect(screen.getByText("Work")).toBeInTheDocument();
    expect(screen.getByText("Important")).toBeInTheDocument();
    expect(screen.getByText("Personal")).toBeInTheDocument();
  });

  test("calls onClickDeleteEntry when delete button is clicked", () => {
    render(
      <DiaryEntryTable
        data={mockDiaryEntries}
        onClickDeleteEntry={mockOnClickDeleteEntry}
        onClickUpdateEntry={mockOnClickUpdateEntry}
      />
    );

    // Get all delete buttons
    const deleteButtons = screen.getAllByLabelText("Eintrag löschen");

    // Click the first delete button
    fireEvent.click(deleteButtons[0]);

    // Check if the handler was called with the correct entry
    expect(mockOnClickDeleteEntry).toHaveBeenCalledTimes(1);
    expect(mockOnClickDeleteEntry).toHaveBeenCalledWith(mockDiaryEntries[0]);
  });

  test("calls onClickUpdateEntry when edit button is clicked", () => {
    render(
      <DiaryEntryTable
        data={mockDiaryEntries}
        onClickDeleteEntry={mockOnClickDeleteEntry}
        onClickUpdateEntry={mockOnClickUpdateEntry}
      />
    );

    // Get all edit buttons
    const editButtons = screen.getAllByLabelText("Eintrag bearbeiten");

    // Click the second edit button
    fireEvent.click(editButtons[1]);

    // Check if the handler was called with the correct entry
    expect(mockOnClickUpdateEntry).toHaveBeenCalledTimes(1);
    expect(mockOnClickUpdateEntry).toHaveBeenCalledWith(mockDiaryEntries[1]);
  });

  test("renders empty table when no data is provided", () => {
    render(
      <DiaryEntryTable
        data={[]}
        onClickDeleteEntry={mockOnClickDeleteEntry}
        onClickUpdateEntry={mockOnClickUpdateEntry}
      />
    );

    // Headers should still be present
    expect(screen.getByText("Titel")).toBeInTheDocument();
    expect(screen.getByText("Inhalt")).toBeInTheDocument();
    expect(screen.getByText("Tags")).toBeInTheDocument();
    expect(screen.getByText("Erstelldatum")).toBeInTheDocument();
    expect(screen.getByText("Aktionen")).toBeInTheDocument();

    // But no data rows
    expect(screen.queryByText("Test Entry 1")).not.toBeInTheDocument();
    expect(screen.queryByText("Test Entry 2")).not.toBeInTheDocument();
  });
});

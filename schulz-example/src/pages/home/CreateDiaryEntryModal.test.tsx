import { render } from "@testing-library/react";
import { CreateDiaryEntryModal } from "@/pages/home/CreateDiaryEntryModal.tsx";
import { userEvent } from "@testing-library/user-event";

describe("CreateDiaryEntryModal", () => {
  it("should render the create modal", () => {
    // Mock the necessary components and hooks
    const { getByText } = render(
      <CreateDiaryEntryModal
        isOpen={true}
        onClose={() => {}}
        onSubmit={() => {}}
        initialValues={null}
      />,
    );

    // Check if the modal title is rendered
    expect(getByText("Tagebucheintrag erstellen")).toBeInTheDocument();
  });

  it("should render the update modal", () => {
    // Mock the necessary components and hooks
    const { getByText, getByLabelText } = render(
      <CreateDiaryEntryModal
        isOpen={true}
        onClose={() => {}}
        onSubmit={() => {}}
        initialValues={{
          title: "Test Title",
          content: "Test Content",
          id: "1",
          createdAt: new Date(),
          diaryEntryToTags: [],
          updatedAt: new Date(),
        }}
      />,
    );

    // Check if the modal title is rendered
    expect(getByText("Tagebucheintrag bearbeiten")).toBeInTheDocument();
    expect(getByLabelText("Titel")).toHaveValue("Test Title");
    expect(getByLabelText("Inhalt")).toHaveValue("Test Content");
  });

  it("can submit form", async () => {
    const user = userEvent.setup();
    const onSubmitMock = vi.fn();
    const { getByLabelText, getByText } = render(
      <CreateDiaryEntryModal
        isOpen={true}
        onClose={()=>{}}
        onSubmit={onSubmitMock}
        initialValues={null}
      />,
    );
    const titleInput = getByLabelText("Titel");
    const contentInput = getByLabelText("Inhalt");
    await user.type(titleInput, "Test Title");
    await user.type(contentInput, "Test Content");

    const submitButton = getByText("Eintrag erstellen");
    await user.click(submitButton);

    expect(onSubmitMock).toHaveBeenCalledWith({
      title: "Test Title",
      content: "Test Content",
    })
  });
});

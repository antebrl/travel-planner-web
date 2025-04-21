import { describe, expect, it, vi } from "vitest";
import { fireEvent, render } from "../../../../tests/test-utils.tsx";
import { CreateDiaryEntryModal } from "./CreateDiaryEntryModal.tsx";
import { findByText, waitFor } from "@testing-library/react";

describe("CreateDiaryEntryModal", () => {
  it("can pass initial values", async () => {
    //prepare
    const { getByLabelText } = render(
      <CreateDiaryEntryModal
        isOpen={true}
        initialValues={{ id: "", tags: [], content: "Content", title: "Title" }}
        onClose={vi.fn()}
      />,
    );

    // console.log(titleInput);
    //assert
    expect(getByLabelText(/Title/i).value).toBe("Title");
    expect(getByLabelText(/Content/i).value).toBe("Content");
  });
  it("can close modal", () => {
    // preapre
    const onCloseMock = vi.fn();
    const { getByLabelText } = render(
      <CreateDiaryEntryModal
        isOpen={true}
        initialValues={{ id: "", tags: [], content: "Content", title: "Title" }}
        onClose={onCloseMock}
      />,
    );
    const closeButton = getByLabelText(/Close/i);

    //act
    fireEvent.click(closeButton);

    // assert
    expect(onCloseMock).toHaveBeenCalled();
  });

  it("can submit data ", async () => {
    const onSubmitMock = vi.fn();
    const { getByLabelText, findByText } = render(
      <CreateDiaryEntryModal
        isOpen={true}
        initialValues={{ id: "", tags: [], content: "", title: "" }}
        onClose={vi.fn()}
        onSubmit={onSubmitMock}
      />,
    );
    expect(getByLabelText(/Title/i).value).toBe("");
    expect(getByLabelText(/Content/i).value).toBe("");

    //act
    fireEvent.change(getByLabelText(/Title/i), { target: { value: "Title" } });
    fireEvent.change(getByLabelText(/Content/i), {
      target: { value: "Content2" },
    });
    // assert

    expect(getByLabelText(/Title/i).value).toBe("Title");
    expect(getByLabelText(/Content/i).value).toBe("Content2");
    //act
    const submitButton = await findByText(/Eintrag bearbeiten/);
    fireEvent.click(submitButton);
    // assert
    await waitFor(() => expect(onSubmitMock).toHaveBeenCalled());

    expect(onSubmitMock.mock.lastCall[0]).toMatchInlineSnapshot(`
      {
        "content": "Content2",
        "id": "",
        "tags": [],
        "title": "Title",
      }
    `);
  });
});

import { describe, it, expect, vi } from "vitest";
import { renderWithUser, screen } from "../../test/utils";
import { BottomInput } from ".";

describe("BottomInput", () => {
  it("disables submit until text is entered", async () => {
    const onSubmit = vi.fn();
    const { user } = renderWithUser(<BottomInput aria-label="질문" onSubmit={onSubmit} />);
    const submit = screen.getByRole("button", { name: "등록" });
    expect(submit).toBeDisabled();
    await user.type(screen.getByRole("textbox", { name: "질문" }), "계약 해지 가능한가요");
    expect(submit).toBeEnabled();
    await user.click(submit);
    expect(onSubmit).toHaveBeenCalledWith("계약 해지 가능한가요");
  });

  it("keeps submit disabled for blank text", async () => {
    const { user } = renderWithUser(<BottomInput aria-label="질문" />);
    await user.type(screen.getByRole("textbox"), "   ");
    expect(screen.getByRole("button", { name: "등록" })).toBeDisabled();
  });

  it("renders toolbar, attachments and actions slots", () => {
    renderWithUser(
      <BottomInput aria-label="질문" toolbar={<span>도구</span>} attachments={<span>첨부</span>} actions={<span>동작</span>} />,
    );
    expect(screen.getByText("도구")).toBeInTheDocument();
    expect(screen.getByText("첨부")).toBeInTheDocument();
    expect(screen.getByText("동작")).toBeInTheDocument();
  });
});

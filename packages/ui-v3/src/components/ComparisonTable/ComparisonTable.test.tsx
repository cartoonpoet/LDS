import { describe, it, expect, vi } from "vitest";
import { renderWithUser, screen } from "../../test/utils";
import { ComparisonTable, ComparisonTableMark } from ".";

describe("ComparisonTable", () => {
  it("renders numbered rows with change markers", () => {
    renderWithUser(
      <ComparisonTable
        aria-label="원본"
        rows={[
          { type: "title", number: 9, content: "제2조 (계약 문서)" },
          { type: "body", number: 12, change: "deleted", content: "삭제된 줄" },
          { type: "body", number: 13, change: "added", content: "추가된 줄" },
        ]}
      />,
    );
    expect(screen.getByRole("table", { name: "원본" })).toBeInTheDocument();
    expect(screen.getByRole("rowheader", { name: "9" })).toBeInTheDocument();
    expect(screen.getByText("삭제")).toBeInTheDocument();
    expect(screen.getByText("추가")).toBeInTheDocument();
  });

  it("calls onExpand from the accordion row", async () => {
    const onExpand = vi.fn();
    const { user } = renderWithUser(<ComparisonTable rows={[{ type: "accordion", lines: 8, onExpand }]} />);
    await user.click(screen.getByRole("button", { name: "Expand 8 Lines..." }));
    expect(onExpand).toHaveBeenCalledOnce();
  });

  it("renders marked words", () => {
    renderWithUser(<ComparisonTableMark change="added">본문과</ComparisonTableMark>);
    expect(screen.getByText("본문과")).toBeInTheDocument();
  });
});

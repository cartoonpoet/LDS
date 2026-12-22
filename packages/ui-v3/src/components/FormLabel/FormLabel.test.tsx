import { describe, it, expect } from "vitest";
import { renderWithUser, screen } from "../../test/utils";
import { FormLabel } from ".";

describe("FormLabel", () => {
  it("links to the input with htmlFor", () => {
    renderWithUser(
      <>
        <FormLabel htmlFor="name">계약명</FormLabel>
        <input id="name" />
      </>,
    );
    expect(screen.getByLabelText("계약명")).toHaveAttribute("id", "name");
  });

  it("announces required to screen readers", () => {
    renderWithUser(<FormLabel required>코드</FormLabel>);
    expect(screen.getByText("(필수)")).toBeInTheDocument();
  });

  it("renders info icon only when info is given", () => {
    const { rerender } = renderWithUser(<FormLabel>코드</FormLabel>);
    expect(screen.queryByRole("img", { name: "도움말" })).not.toBeInTheDocument();
    rerender(<FormLabel info="설명">코드</FormLabel>);
    expect(screen.getByRole("img", { name: "도움말" })).toBeInTheDocument();
  });
});

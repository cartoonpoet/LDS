import { describe, it, expect } from "vitest";
import { renderWithUser, screen } from "../../test/utils";
import { FormTable, FormTableRow } from ".";

describe("FormTable", () => {
  it("renders label and value", () => {
    renderWithUser(
      <FormTable>
        <FormTableRow label="코드">INC</FormTableRow>
      </FormTable>,
    );
    expect(screen.getByText("코드")).toBeInTheDocument();
    expect(screen.getByText("INC")).toBeInTheDocument();
  });

  it("links label to input with htmlFor and marks required", () => {
    renderWithUser(
      <FormTableRow label="코드명" htmlFor="name" required>
        <input id="name" />
      </FormTableRow>,
    );
    expect(screen.getByLabelText(/코드명/)).toHaveAttribute("id", "name");
    expect(screen.getByText("(필수)")).toBeInTheDocument();
  });

  it("renders info icon only when info is given", () => {
    renderWithUser(<FormTableRow label="코드명" info="설명">값</FormTableRow>);
    expect(screen.getByRole("img", { name: "도움말" })).toBeInTheDocument();
  });
});

import { describe, it, expect } from "vitest";
import { renderWithUser, screen } from "../../test/utils";
import { ProgressStep, ProgressStepper } from ".";

describe("ProgressStep", () => {
  it("announces status and marks the current step", () => {
    renderWithUser(<ProgressStep icon={<svg />} label="법무 검토" status="inProgress" />);
    expect(screen.getByText("(진행 중)")).toBeInTheDocument();
    expect(screen.getByText("법무 검토").closest("[aria-current]")).toHaveAttribute("aria-current", "step");
  });
});

describe("ProgressStepper", () => {
  it("renders steps as an ordered list with arrows between", () => {
    const { container } = renderWithUser(
      <ProgressStepper
        steps={[
          { icon: <svg />, label: "임시 저장", status: "completed" },
          { icon: <svg />, label: "법무 검토", status: "inProgress" },
          { icon: <svg />, label: "체결", status: "scheduled" },
        ]}
      />,
    );
    expect(screen.getAllByRole("listitem")).toHaveLength(3);
    expect(container.querySelectorAll("li > svg")).toHaveLength(2);
  });
});

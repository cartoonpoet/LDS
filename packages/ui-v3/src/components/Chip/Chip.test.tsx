import { describe, it, expect, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { Chip } from ".";

describe("Chip", () => {
  it("renders content", () => {
    render(<Chip>Option 1</Chip>);
    expect(screen.getByText("Option 1")).toBeInTheDocument();
  });

  it("calls onDismiss when dismiss button is clicked", async () => {
    const onDismiss = vi.fn();
    render(
      <Chip dismissible onDismiss={onDismiss}>
        Option 1
      </Chip>
    );

    fireEvent.click(screen.getByRole("button", { name: "Remove chip" }));
    // 닫힘 애니메이션 후 onDismiss 호출
    await waitFor(() => {
      expect(onDismiss).toHaveBeenCalledTimes(1);
    });
  });
});

describe("Chip checkable (Figma Option Chip)", () => {
  it("shows a check icon only when selected", () => {
    const { container, rerender } = render(<Chip checkable>Option</Chip>);
    expect(container.querySelector("svg")).toBeNull();
    rerender(<Chip checkable selected>Option</Chip>);
    expect(container.querySelector("svg")).not.toBeNull();
  });

  it("ignores leadingIcon when checkable", () => {
    render(<Chip checkable leadingIcon={<span data-testid="ic" />}>Option</Chip>);
    expect(screen.queryByTestId("ic")).not.toBeInTheDocument();
  });
});


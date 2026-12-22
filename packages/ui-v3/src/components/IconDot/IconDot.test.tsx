import { describe, it, expect } from "vitest";
import { renderWithUser, screen } from "../../test/utils";
import { IconDot } from ".";

describe("IconDot", () => {
  it("renders the icon with a dot by default", () => {
    const { container } = renderWithUser(<IconDot icon={<svg data-testid="icon" />} />);
    expect(screen.getByTestId("icon")).toBeInTheDocument();
    expect(container.querySelectorAll("span[aria-hidden='true']")).toHaveLength(1);
  });

  it("hides the dot when dot is false", () => {
    const { container } = renderWithUser(<IconDot icon={<svg />} dot={false} />);
    expect(container.querySelectorAll("span[aria-hidden='true']")).toHaveLength(0);
  });
});

import { describe, it, expect, vi } from "vitest";
import { renderWithUser, screen } from "../../test/utils";
import { IconButton } from ".";

describe("IconButton", () => {
  it("is labelled by aria-label", () => {
    renderWithUser(<IconButton icon={<svg />} aria-label="설정" />);
    expect(screen.getByRole("button", { name: "설정" })).toHaveAttribute("type", "button");
  });

  it("calls onClick and respects disabled", async () => {
    const onClick = vi.fn();
    const { user, rerender } = renderWithUser(<IconButton icon={<svg />} aria-label="설정" onClick={onClick} />);
    await user.click(screen.getByRole("button"));
    expect(onClick).toHaveBeenCalledOnce();
    rerender(<IconButton icon={<svg />} aria-label="설정" onClick={onClick} disabled />);
    await user.click(screen.getByRole("button"));
    expect(onClick).toHaveBeenCalledOnce();
  });
});

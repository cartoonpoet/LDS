import { describe, it, expect, vi } from "vitest";
import { renderWithUser, screen } from "../../test/utils";
import { CustomOptionButton, FormOptionButtonGroup } from ".";

const items = [
  { value: "secret", label: "극비" },
  { value: "security", label: "보안", variant: "secondary" as const },
  { value: "normal", label: "일반", variant: "transparent" as const },
];

describe("CustomOptionButton", () => {
  it("exposes selected as aria-pressed", () => {
    renderWithUser(<CustomOptionButton selected>극비</CustomOptionButton>);
    expect(screen.getByRole("button", { name: "극비" })).toHaveAttribute("aria-pressed", "true");
  });
});

describe("FormOptionButtonGroup", () => {
  it("is a radiogroup named by its label", () => {
    renderWithUser(<FormOptionButtonGroup label="보안 등급" items={items} defaultValue="normal" />);
    expect(screen.getByRole("radiogroup", { name: "보안 등급" })).toBeInTheDocument();
    expect(screen.getByRole("radio", { name: "일반" })).toHaveAttribute("aria-checked", "true");
  });

  it("selects one option and calls onChange", async () => {
    const onChange = vi.fn();
    const { user } = renderWithUser(<FormOptionButtonGroup items={items} defaultValue="normal" onChange={onChange} />);
    await user.click(screen.getByRole("radio", { name: "극비" }));
    expect(onChange).toHaveBeenCalledWith("secret");
    expect(screen.getByRole("radio", { name: "극비" })).toHaveAttribute("aria-checked", "true");
    expect(screen.getByRole("radio", { name: "일반" })).toHaveAttribute("aria-checked", "false");
  });
});

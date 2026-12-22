import { describe, it, expect, vi } from "vitest";
import { renderWithUser, screen } from "../../test/utils";
import { SearchSelect } from ".";

const options = [
  { value: "erp", label: "ERP" },
  { value: "gw", label: "그룹웨어" },
  { value: "mdm", label: "MDM" },
];

describe("SearchSelect", () => {
  it("opens the full list on focus", async () => {
    const { user } = renderWithUser(<SearchSelect options={options} aria-label="시스템" />);
    await user.click(screen.getByRole("combobox", { name: "시스템" }));
    expect(screen.getAllByRole("option")).toHaveLength(3);
  });

  it("filters by typed text and selects", async () => {
    const onChange = vi.fn();
    const { user } = renderWithUser(<SearchSelect options={options} onChange={onChange} aria-label="시스템" />);
    const input = screen.getByRole("combobox");
    await user.type(input, "그룹");
    expect(screen.getAllByRole("option")).toHaveLength(1);
    await user.click(screen.getByRole("option", { name: "그룹웨어" }));
    expect(onChange).toHaveBeenCalledWith("gw", options[1]);
    expect(input).toHaveValue("그룹웨어");
    expect(input).toHaveAttribute("aria-expanded", "false");
  });

  it("selects with keyboard", async () => {
    const onChange = vi.fn();
    const { user } = renderWithUser(<SearchSelect options={options} onChange={onChange} aria-label="시스템" />);
    await user.click(screen.getByRole("combobox"));
    await user.keyboard("{ArrowDown}{ArrowDown}{Enter}");
    expect(onChange).toHaveBeenCalledWith("gw", options[1]);
  });

  it("reopens on click after a mouse selection", async () => {
    const { user } = renderWithUser(<SearchSelect options={options} aria-label="시스템" />);
    const input = screen.getByRole("combobox");
    await user.click(input);
    await user.click(screen.getByRole("option", { name: "MDM" }));
    await user.click(input);
    expect(input).toHaveAttribute("aria-expanded", "true");
  });

  it("keeps opening when a consumer passes onFocus", async () => {
    const onFocus = vi.fn();
    const { user } = renderWithUser(<SearchSelect options={options} aria-label="시스템" onFocus={onFocus} />);
    await user.click(screen.getByRole("combobox"));
    expect(onFocus).toHaveBeenCalled();
    expect(screen.getAllByRole("option")).toHaveLength(3);
  });

  it("closes when focus leaves with Tab and points at the highlighted option", async () => {
    const { user } = renderWithUser(
      <>
        <SearchSelect options={options} aria-label="시스템" />
        <button type="button">다음</button>
      </>,
    );
    const input = screen.getByRole("combobox");
    await user.click(input);
    await user.keyboard("{ArrowDown}");
    expect(input).toHaveAttribute("aria-activedescendant", screen.getByRole("option", { name: "ERP" }).id);
    await user.tab();
    expect(input).toHaveAttribute("aria-expanded", "false");
  });

  it("shows no-result text", async () => {
    const { user } = renderWithUser(<SearchSelect options={options} aria-label="시스템" noResultText="없음" />);
    await user.type(screen.getByRole("combobox"), "zzz");
    expect(screen.getByText("없음")).toBeInTheDocument();
  });
});

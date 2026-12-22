import { describe, it, expect, vi } from "vitest";
import { renderWithUser, screen } from "../../test/utils";
import { Pagination, PaginationCount } from ".";

describe("Pagination", () => {
  it("renders page buttons", () => {
    renderWithUser(<Pagination page={1} totalPages={5} onPageChange={() => {}} />);
    expect(screen.getByText("1")).toBeInTheDocument();
    expect(screen.getByText("5")).toBeInTheDocument();
  });

  it("marks current page with aria-current", () => {
    renderWithUser(<Pagination page={3} totalPages={5} onPageChange={() => {}} />);
    expect(screen.getByText("3")).toHaveAttribute("aria-current", "page");
  });

  it("calls onPageChange on page click", async () => {
    const onPageChange = vi.fn();
    const { user } = renderWithUser(
      <Pagination page={1} totalPages={5} onPageChange={onPageChange} />,
    );
    await user.click(screen.getByText("3"));
    expect(onPageChange).toHaveBeenCalledWith(3);
  });

  it("disables prev button on first page", () => {
    renderWithUser(<Pagination page={1} totalPages={5} onPageChange={() => {}} />);
    expect(screen.getByLabelText("이전 페이지")).toBeDisabled();
  });

  it("disables next button on last page", () => {
    renderWithUser(<Pagination page={5} totalPages={5} onPageChange={() => {}} />);
    expect(screen.getByLabelText("다음 페이지")).toBeDisabled();
  });

  it("navigates with prev/next buttons", async () => {
    const onPageChange = vi.fn();
    const { user } = renderWithUser(
      <Pagination page={3} totalPages={5} onPageChange={onPageChange} />,
    );
    await user.click(screen.getByLabelText("이전 페이지"));
    expect(onPageChange).toHaveBeenCalledWith(2);
    await user.click(screen.getByLabelText("다음 페이지"));
    expect(onPageChange).toHaveBeenCalledWith(4);
  });
});

describe("PaginationCount", () => {
  it("renders total count", () => {
    renderWithUser(<PaginationCount totalCount={150} />);
    expect(screen.getByText(/150/)).toBeInTheDocument();
  });
});

describe("Pagination types (Figma Type)", () => {
  it("numbers type has no prev/next buttons", () => {
    renderWithUser(<Pagination type="numbers" page={2} totalPages={5} onPageChange={() => {}} />);
    expect(screen.queryByLabelText("이전 페이지")).not.toBeInTheDocument();
    expect(screen.queryByLabelText("다음 페이지")).not.toBeInTheDocument();
    expect(screen.getByText("2")).toHaveAttribute("aria-current", "page");
  });

  it("iconAndText type shows previous/next labels and navigates", async () => {
    const onPageChange = vi.fn();
    const { user } = renderWithUser(
      <Pagination type="iconAndText" previousLabel="이전" nextLabel="다음" page={3} totalPages={5} onPageChange={onPageChange} />,
    );
    expect(screen.getByText("이전")).toBeInTheDocument();
    expect(screen.getByText("다음")).toBeInTheDocument();
    await user.click(screen.getByLabelText("다음 페이지"));
    expect(onPageChange).toHaveBeenCalledWith(4);
  });

  it.each(["icons", "onlyIcons"] as const)("%s type keeps prev/next buttons", (type) => {
    renderWithUser(<Pagination type={type} page={1} totalPages={5} onPageChange={() => {}} />);
    expect(screen.getByLabelText("이전 페이지")).toBeDisabled();
    expect(screen.getByLabelText("다음 페이지")).toBeEnabled();
  });

  it("totalCount renders count before pages", () => {
    const { container } = renderWithUser(<Pagination page={1} totalPages={5} totalCount={1144} onPageChange={() => {}} />);
    const nav = container.querySelector("nav")!;
    expect(nav.firstElementChild).toHaveTextContent("총1,144건");
  });
});

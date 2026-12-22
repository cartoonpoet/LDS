import { describe, it, expect, vi } from "vitest";
import { renderWithUser, screen } from "../../test/utils";
import { ListDetail, ListDetailItem } from ".";

describe("ListDetail", () => {
  it("renders title, count, list and detail", () => {
    renderWithUser(
      <ListDetail title="코드 그룹" count={2} list={<ListDetailItem title="요청 유형" />} detail={<p>상세</p>} />,
    );
    expect(screen.getByRole("heading", { name: "코드 그룹" })).toBeInTheDocument();
    expect(screen.getByText("2")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /요청 유형/ })).toBeInTheDocument();
    expect(screen.getByText("상세")).toBeInTheDocument();
  });
});

describe("ListDetailItem", () => {
  it("marks the selected item with aria-current", () => {
    renderWithUser(<ListDetailItem title="요청 유형" meta="REQ_TYPE" selected />);
    expect(screen.getByRole("button")).toHaveAttribute("aria-current", "true");
  });

  it("calls onClick", async () => {
    const onClick = vi.fn();
    const { user } = renderWithUser(<ListDetailItem title="권한" onClick={onClick} />);
    await user.click(screen.getByRole("button", { name: "권한" }));
    expect(onClick).toHaveBeenCalledOnce();
  });

  it("shows warning icon and badge when given", () => {
    renderWithUser(<ListDetailItem title="반영 환경" warning badge={<span>신규</span>} />);
    expect(screen.getByRole("img", { name: "경고" })).toBeInTheDocument();
    expect(screen.getByText("신규")).toBeInTheDocument();
  });
});

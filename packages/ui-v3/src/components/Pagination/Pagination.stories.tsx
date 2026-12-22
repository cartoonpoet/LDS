import { useState } from "react";
import type { ReactNode } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Pagination, PaginationCount } from ".";
import { lightThemeClass } from "@lds/tokens";

/**
 * ## Pagination
 *
 * 페이지 네비게이션 컴포넌트. Figma Type 6가지(Basic · Count · Numbers · Icon & Text · Icons · Only Icons)와 단독 PaginationCount를 지원합니다.
 *
 * ### Import
 * ```tsx
 * import { Pagination, PaginationCount } from "@lawkit/ui";
 * ```
 *
 * ### Props (Pagination)
 * | Prop | Type | Default | Description |
 * |------|------|---------|-------------|
 * | `page` | `number` | - | 현재 페이지 (1-based) |
 * | `totalPages` | `number` | - | 전체 페이지 수 |
 * | `onPageChange` | `(page: number) => void` | - | 페이지 변경 핸들러 |
 * | `visiblePages` | `number` | `7` | 표시할 페이지 번호 수 |
 * | `totalCount` | `number` | - | 전체 건수 (설정 시 Count 타입: 왼쪽 "총 N건") |
 * | `type` | `"basic" \| "numbers" \| "iconAndText" \| "icons" \| "onlyIcons"` | `"basic"` | 모양 (Figma Type) |
 * | `size` | `"small" \| "medium" \| "large"` | 타입별 | 크기 (basic·icons small, 나머지 medium) |
 * | `previousLabel` / `nextLabel` | `string` | `"Prev"` / `"Next"` | iconAndText 화살표 옆 글자 |
 */
const meta: Meta<typeof Pagination> = {
  title: "Components/Pagination",
  component: Pagination,
  decorators: [
    (Story) => (
      <div className={lightThemeClass} style={{ padding: 24, backgroundColor: "#f2f4f6" }}>
        <Story />
      </div>
    ),
  ],
  tags: ["autodocs"],
  argTypes: {
    page: { description: "현재 페이지 (1-based)" },
    totalPages: { description: "전체 페이지 수" },
    visiblePages: { description: "표시할 페이지 번호 수" },
    totalCount: { description: "전체 건수 (설정 시 '총 N건' 표시)" },
    type: { control: "select", options: ["basic", "numbers", "iconAndText", "icons", "onlyIcons"], description: "모양 (Figma Type)" },
    size: { control: "select", options: ["small", "medium", "large"], description: "크기" },
  },
};
export default meta;
type Story = StoryObj<typeof Pagination>;

export const TemplateCode: Story = {
  name: "Template Code",
  render: () => {
    const [page, setPage] = useState(4);
    return <Pagination page={page} totalPages={10} onPageChange={setPage} />;
  },
  parameters: {
    docs: {
      source: {
        code: `import { useState } from "react";
import { Pagination, PaginationCount } from "@lawkit/ui";

function MyPage() {
  const [page, setPage] = useState(1);
  return (
    <>
      {/* Basic */}
      <Pagination page={page} totalPages={10} onPageChange={setPage} />

      {/* Figma Type */}
      <Pagination type="numbers" page={page} totalPages={10} onPageChange={setPage} />
      <Pagination type="iconAndText" previousLabel="이전" nextLabel="다음" page={page} totalPages={10} onPageChange={setPage} />
      <Pagination type="icons" size="large" page={page} totalPages={10} onPageChange={setPage} />
      <Pagination type="onlyIcons" page={page} totalPages={10} onPageChange={setPage} />

      {/* With Count */}
      <Pagination page={page} totalPages={100} onPageChange={setPage} totalCount={1144} />

      {/* Count only */}
      <PaginationCount totalCount={1144} />
    </>
  );
}
`,
      },
    },
  },
};

/** Basic — 페이지 번호만 */
export const Basic: Story = {
  render: () => {
    const [page, setPage] = useState(4);
    return (
      <Pagination page={page} totalPages={10} onPageChange={setPage} />
    );
  },
};

/** Figma Type 6가지 */
export const Types: Story = {
  render: () => {
    const [page, setPage] = useState(4);
    const row = (label: string, node: ReactNode) => (
      <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
        <span style={{ width: 120, fontSize: 12, color: "#626f86" }}>{label}</span>
        {node}
      </div>
    );
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        {row("Basic", <Pagination page={page} totalPages={10} onPageChange={setPage} />)}
        {row("Numbers", <Pagination type="numbers" page={page} totalPages={10} onPageChange={setPage} />)}
        {row("Icon & Text", <Pagination type="iconAndText" page={page} totalPages={10} onPageChange={setPage} />)}
        {row("Icons · Small", <Pagination type="icons" page={page} totalPages={10} onPageChange={setPage} />)}
        {row("Icons · Large", <Pagination type="icons" size="large" page={page} totalPages={10} onPageChange={setPage} />)}
        {row("Only Icons", <Pagination type="onlyIcons" page={page} totalPages={10} onPageChange={setPage} />)}
      </div>
    );
  },
};

/** With Count — 왼쪽 "총 N건" + 가운데 페이지 (Figma Count) */
export const WithCount: Story = {
  render: () => {
    const [page, setPage] = useState(4);
    return (
      <Pagination
        page={page}
        totalPages={100}
        onPageChange={setPage}
        totalCount={1144}
      />
    );
  },
};

/** Read Link — "총 N건" 텍스트만 */
export const ReadLink: Story = {
  render: () => (
    <PaginationCount totalCount={1144} />
  ),
};

/** 첫 페이지 (Prev 비활성) */
export const FirstPage: Story = {
  render: () => {
    const [page, setPage] = useState(1);
    return (
      <Pagination page={page} totalPages={20} onPageChange={setPage} />
    );
  },
};

/** 마지막 페이지 (Next 비활성) */
export const LastPage: Story = {
  render: () => {
    const [page, setPage] = useState(20);
    return (
      <Pagination page={page} totalPages={20} onPageChange={setPage} />
    );
  },
};

/** 적은 페이지 수 */
export const FewPages: Story = {
  render: () => {
    const [page, setPage] = useState(1);
    return (
      <Pagination page={page} totalPages={3} onPageChange={setPage} />
    );
  },
};

/** 커스텀 visiblePages */
export const CustomVisiblePages: Story = {
  render: () => {
    const [page, setPage] = useState(5);
    return (
      <Pagination
        page={page}
        totalPages={50}
        onPageChange={setPage}
        visiblePages={5}
        totalCount={500}
      />
    );
  },
};

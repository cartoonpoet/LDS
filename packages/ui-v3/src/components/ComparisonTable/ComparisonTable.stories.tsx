import type { Meta, StoryObj } from "@storybook/react";
import { lightThemeClass } from "@lds/tokens";
import { ComparisonTable, ComparisonTableMark } from ".";
import type { ComparisonTableRow } from ".";

/**
 * ## ComparisonTable
 *
 * 문서 비교 표 한쪽 (Figma Comparison Table). 원본 · 수정본 두 개를 나란히 놓아 씁니다.
 *
 * ### Props
 * | Prop | Type | Default | Description |
 * |------|------|---------|-------------|
 * | `rows` | `ComparisonTableRow[]` | - | 줄 목록 |
 *
 * ### ComparisonTableRow
 * | type | 필드 | Figma |
 * |------|------|-------|
 * | `"accordion"` | `lines`, `label?`, `onExpand?` | Accordion Cell |
 * | `"title"` | `number`, `content` | Title Cell |
 * | `"body"` | `number`, `content`, `change?` (`"added" \| "deleted"`), `highlight?` | Body Cell |
 *
 * 줄 안에서 바뀐 낱말은 `<ComparisonTableMark change="added">`로 색을 입힙니다.
 */
const left: ComparisonTableRow[] = [
  { type: "accordion", lines: 8 },
  { type: "title", number: 9, content: "제2조 (계약 문서)" },
  { type: "body", number: 10, content: "1. 본 계약에 첨부된 문서는 본 계약의 일부를 구성한다." },
  { type: "body", number: 11, content: "2. 본 계약의 본문과 첨부문서간에 내용이 상치되는 경우 본 계약의 본문이 우선하여 적용되며, 첨부문서들 간에는 첨부된 순서대로 우선 적용된다." },
  {
    type: "body",
    number: 12,
    change: "deleted",
    content: (
      <>
        3. 본 계약의 <ComparisonTableMark change="deleted">본문과</ComparisonTableMark> 내용이 상치되는 경우 본 계약의 본문이 우선하여 적용되며, 첨부문서들 간에는 첨부된 순서대로 우선 적용된다.
      </>
    ),
  },
  { type: "title", number: 14, content: <>제3조 <ComparisonTableMark change="deleted">(비고)</ComparisonTableMark></> },
  {
    type: "body",
    number: 16,
    change: "deleted",
    highlight: true,
    content: <ComparisonTableMark change="deleted">1. 용역 업무의 수행 과정, 수행 방법, 수행 결과와 관련하여 제3자의 지적재산권 등 권리를 침해하지 아니한다.</ComparisonTableMark>,
  },
  { type: "accordion", lines: 7 },
];

const right: ComparisonTableRow[] = [
  { type: "accordion", lines: 8 },
  { type: "title", number: 9, content: "제2조 (계약 문서)" },
  { type: "body", number: 10, content: "1. 본 계약에 첨부된 문서는 본 계약의 일부를 구성한다." },
  { type: "body", number: 11, content: "2. 본 계약의 본문과 첨부문서간에 내용이 상치되는 경우 본 계약의 본문이 우선하여 적용되며, 첨부문서들 간에는 첨부된 순서대로 우선 적용된다." },
  {
    type: "body",
    number: 12,
    change: "added",
    content: (
      <>
        3. 본 계약의 <ComparisonTableMark change="added">본문과 첨부문서 간에</ComparisonTableMark> 내용이 상치되는 경우 본 계약의 본문이 우선하여 적용되며, 첨부문서들 간에는 첨부된 순서대로 우선 적용된다.
      </>
    ),
  },
  { type: "title", number: 14, content: <>제3조 <ComparisonTableMark change="added">(계약 이행 보증)</ComparisonTableMark></> },
  {
    type: "body",
    number: 16,
    change: "added",
    highlight: true,
    content: <ComparisonTableMark change="added">1. 을은 본 계약상 의무 이행 및 채무불이행 책임을 보증하기 위하여 계약 금액의 10%에 해당하는 금액을 보험 가액으로 한다.</ComparisonTableMark>,
  },
  { type: "accordion", lines: 7 },
];

const meta: Meta<typeof ComparisonTable> = {
  title: "Components/ComparisonTable",
  component: ComparisonTable,
  args: { rows: right, "aria-label": "수정본" },
  decorators: [(Story) => <div className={lightThemeClass} style={{ padding: 24, background: "#ffffff" }}><Story /></div>],
  tags: ["autodocs"],
};
export default meta;
type Story = StoryObj<typeof ComparisonTable>;

export const TemplateCode: Story = {
  name: "Template Code",
  parameters: {
    docs: {
      source: {
        code: `import { ComparisonTable, ComparisonTableMark } from "@lawkit/ui";

// 원본 · 수정본을 나란히
<div style={{ display: "grid", gridTemplateColumns: "1fr 1fr" }}>
  <ComparisonTable
    aria-label="원본"
    rows={[
      { type: "accordion", lines: 8, onExpand: expandTop },
      { type: "title", number: 9, content: "제2조 (계약 문서)" },
      { type: "body", number: 10, content: "1. 본 계약에 첨부된 문서는 본 계약의 일부를 구성한다." },
      {
        type: "body",
        number: 12,
        change: "deleted",
        content: <>3. 본 계약의 <ComparisonTableMark change="deleted">본문과</ComparisonTableMark> 내용이 …</>,
      },
    ]}
  />
  <ComparisonTable aria-label="수정본" rows={revisedRows} />
</div>`,
      },
    },
  },
};

/** Figma Comparison Table / Sample */
export const Sample: Story = {
  render: () => (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", width: 1100 }}>
      <ComparisonTable aria-label="원본" rows={left} />
      <ComparisonTable aria-label="수정본" rows={right} />
    </div>
  ),
};

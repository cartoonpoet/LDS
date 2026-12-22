import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { lightThemeClass } from "@lds/tokens";
import { SearchSelect } from ".";

const options = [
  { value: "erp", label: "ERP" },
  { value: "groupware", label: "그룹웨어" },
  { value: "mdm", label: "MDM" },
  { value: "sap", label: "SAP" },
  { value: "hr", label: "인사 시스템" },
];

/**
 * ## SearchSelect
 *
 * 검색해서 고르는 선택 칸 (Figma Search Select). 모양은 Select와 같고, 칸에 바로 글자를 입력해 목록을 걸러 고릅니다.
 *
 * ### Props
 * | Prop | Type | Default | Description |
 * |------|------|---------|-------------|
 * | `options` | `{ value, label }[]` | - | 항목 |
 * | `value` / `defaultValue` | `string` | - | 고른 값 |
 * | `onChange` | `(value, option) => void` | - | 고를 때 |
 * | `size` | `"small" \| "medium" \| "large"` | `"medium"` | 크기 (32 · 38 · 40px) |
 * | `placeholder` | `string` | `"검색해서 선택"` | 안내 글자 |
 */
const meta: Meta<typeof SearchSelect> = {
  title: "Components/SearchSelect",
  component: SearchSelect,
  decorators: [(Story) => <div className={lightThemeClass} style={{ padding: 24, background: "#ffffff", width: 240, minHeight: 280 }}><Story /></div>],
  tags: ["autodocs"],
  args: { options, size: "medium", "aria-label": "연동 시스템" },
  argTypes: { size: { control: "select", options: ["small", "medium", "large"] } },
};
export default meta;
type Story = StoryObj<typeof SearchSelect>;

export const TemplateCode: Story = {
  name: "Template Code",
  parameters: {
    docs: {
      source: {
        code: `import { SearchSelect } from "@lawkit/ui";

const [system, setSystem] = useState("");

<SearchSelect
  aria-label="연동 시스템"
  options={[
    { value: "erp", label: "ERP" },
    { value: "groupware", label: "그룹웨어" },
  ]}
  value={system}
  onChange={setSystem}
/>

// 크기
<SearchSelect size="small" options={options} aria-label="연동 시스템" />`,
      },
    },
  },
};

export const Playground: Story = {};

export const Controlled: Story = {
  render: function ControlledStory(args) {
    const [value, setValue] = useState("erp");
    return <SearchSelect {...args} value={value} onChange={setValue} />;
  },
};

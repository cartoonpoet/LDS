import type { Meta, StoryObj } from "@storybook/react";
import { lightThemeClass } from "@lds/tokens";
import { FormTable, FormTableRow } from ".";
import { Input } from "../Input";
import { Textarea } from "../Textarea";
import { Switch } from "../Switch";

/**
 * ## FormTable
 *
 * 팝업 · 등록/수정 화면의 표 형식 입력 (Figma Form Table / Row). 왼쪽 라벨 칸 140 + 오른쪽 값 칸.
 *
 * ### FormTableRow Props
 * | Prop | Type | Default | Description |
 * |------|------|---------|-------------|
 * | `label` | `ReactNode` | - | 왼쪽 라벨 |
 * | `htmlFor` | `string` | - | 라벨과 연결할 입력 칸 id |
 * | `required` | `boolean` | `false` | 필수 * (Figma Mandatory) |
 * | `info` | `ReactNode` | - | 도움말 툴팁 (Figma Info icon) |
 * | `children` | `ReactNode` | - | 값 (글자 · Input · Textarea · Switch) |
 */
const meta: Meta<typeof FormTable> = {
  title: "Components/FormTable",
  component: FormTable,
  decorators: [(Story) => <div className={lightThemeClass} style={{ padding: 24, background: "#ffffff", width: 500 }}><Story /></div>],
  tags: ["autodocs"],
};
export default meta;
type Story = StoryObj<typeof FormTable>;

export const TemplateCode: Story = {
  name: "Template Code",
  parameters: {
    docs: {
      source: {
        code: `import { FormTable, FormTableRow, Input, Textarea, Switch } from "@lawkit/ui";

<FormTable>
  {/* 바꿀 수 없는 값은 글자로 */}
  <FormTableRow label="코드 그룹">요청 유형 (REQ_TYPE)</FormTableRow>

  {/* 입력 칸 · 필수 · 도움말 */}
  <FormTableRow label="코드명" htmlFor="codeName" required info="화면에 보이는 이름이에요">
    <Input id="codeName" placeholder="코드명" />
  </FormTableRow>
  <FormTableRow label="비고" htmlFor="memo">
    <Textarea id="memo" rows={1} />
  </FormTableRow>
  <FormTableRow label="사용 여부">
    <Switch checked={used} onCheckedChange={setUsed} />
  </FormTableRow>
</FormTable>`,
      },
    },
  },
};

/** Figma Form Table / 사용 예시 */
export const Example: Story = {
  render: () => (
    <FormTable>
      <FormTableRow label="코드 그룹">요청 유형 (REQ_TYPE)</FormTableRow>
      <FormTableRow label="코드">INC</FormTableRow>
      <FormTableRow label="코드명" htmlFor="code-name" required info="화면에 보이는 이름이에요">
        <Input id="code-name" placeholder="Placeholder" />
      </FormTableRow>
      <FormTableRow label="영문명" htmlFor="code-en">
        <Input id="code-en" placeholder="Placeholder" />
      </FormTableRow>
      <FormTableRow label="비고" htmlFor="code-memo">
        <Textarea id="code-memo" rows={1} placeholder="Placeholder" />
      </FormTableRow>
      <FormTableRow label="사용 여부">
        <Switch defaultChecked aria-label="사용 여부" />
      </FormTableRow>
    </FormTable>
  ),
};

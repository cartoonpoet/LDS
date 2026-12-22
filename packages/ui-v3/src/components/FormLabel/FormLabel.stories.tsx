import type { Meta, StoryObj } from "@storybook/react";
import { lightThemeClass } from "@lds/tokens";
import { FormLabel } from ".";

/**
 * ## FormLabel
 *
 * 입력 칸 위 라벨 (Figma Form Label). `required`면 파란 점, `info`를 주면 도움말 아이콘이 붙습니다.
 *
 * ### Props
 * | Prop | Type | Default | Description |
 * |------|------|---------|-------------|
 * | `required` | `boolean` | `false` | 필수 표시 (Figma State=Mandatory) |
 * | `info` | `ReactNode` | - | 도움말 툴팁 (Figma Info icon) |
 * | `htmlFor` | `string` | - | 연결할 입력 칸 id |
 */
const meta: Meta<typeof FormLabel> = {
  title: "Components/FormLabel",
  component: FormLabel,
  decorators: [(Story) => <div className={lightThemeClass} style={{ padding: 24, background: "#ffffff" }}><Story /></div>],
  tags: ["autodocs"],
  args: { children: "Form Label", required: false, info: "도움말 문구" },
};
export default meta;
type Story = StoryObj<typeof FormLabel>;

export const TemplateCode: Story = {
  name: "Template Code",
  parameters: {
    docs: {
      source: {
        code: `import { FormLabel, Input } from "@lawkit/ui";

// 기본
<FormLabel htmlFor="name">계약명</FormLabel>
<Input id="name" />

// 필수 + 도움말
<FormLabel htmlFor="code" required info="영문 대문자와 _만 쓸 수 있어요">코드</FormLabel>`,
      },
    },
  },
};

export const Playground: Story = {};

/** Figma State Default · Mandatory */
export const States: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 32 }}>
      <FormLabel info="도움말">Form Label</FormLabel>
      <FormLabel required info="도움말">Form Label</FormLabel>
      <FormLabel required>Form Label</FormLabel>
    </div>
  ),
};

import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { lightThemeClass } from "@lds/tokens";
import { CustomOptionButton, FormOptionButtonGroup } from ".";
import { iconRegistry } from "../Icon";

const LockIcon = iconRegistry.lock;
const ShieldIcon = iconRegistry.shield;

/**
 * ## CustomOptionButton
 *
 * 선택지 버튼 (Figma Custom Option Button)과 라벨까지 묶은 `FormOptionButtonGroup` (Figma Form Option Button Group).
 *
 * ### CustomOptionButton Props
 * | Prop | Type | Default | Description |
 * |------|------|---------|-------------|
 * | `variant` | `"primary" \| "secondary" \| "transparent"` | `"primary"` | 색 (Figma Type) |
 * | `selected` | `boolean` | `false` | 선택됨 (Figma State=Active) |
 * | `icon` | `ReactNode` | - | 앞 아이콘 (14px) |
 *
 * ### FormOptionButtonGroup Props
 * | Prop | Type | Default | Description |
 * |------|------|---------|-------------|
 * | `label` | `ReactNode` | - | 위 라벨 (Form Label) |
 * | `required` | `boolean` | - | 필수 표시 |
 * | `items` | `FormOptionButtonItem[]` | - | `{ value, label, icon?, variant?, disabled? }` |
 * | `value` / `defaultValue` / `onChange` | `string` | - | 고른 값 |
 */
const meta: Meta<typeof CustomOptionButton> = {
  title: "Components/CustomOptionButton",
  component: CustomOptionButton,
  decorators: [(Story) => <div className={lightThemeClass} style={{ padding: 24, background: "#ffffff" }}><Story /></div>],
  tags: ["autodocs"],
  args: { children: "극비", variant: "primary", selected: false },
  argTypes: {
    variant: { control: "select", options: ["primary", "secondary", "transparent"] },
  },
};
export default meta;
type Story = StoryObj<typeof CustomOptionButton>;

export const TemplateCode: Story = {
  name: "Template Code",
  parameters: {
    docs: {
      source: {
        code: `import { FormOptionButtonGroup, CustomOptionButton } from "@lawkit/ui";

// 라벨 + 하나만 고르는 선택지 (보안 등급)
const [level, setLevel] = useState("normal");

<FormOptionButtonGroup
  label="보안 등급"
  required
  items={[
    { value: "secret", label: "극비", icon: <LockIcon />, variant: "primary" },
    { value: "security", label: "보안", icon: <ShieldIcon />, variant: "secondary" },
    { value: "normal", label: "일반", variant: "transparent" },
  ]}
  value={level}
  onChange={setLevel}
/>

// 버튼 하나만
<CustomOptionButton variant="secondary" selected>보안</CustomOptionButton>`,
      },
    },
  },
};

export const Playground: Story = {};

/** Figma Type × State */
export const Variants: Story = {
  render: () => (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(2, max-content)", gap: 14 }}>
      <CustomOptionButton icon={<LockIcon />}>극비</CustomOptionButton>
      <CustomOptionButton icon={<LockIcon />} selected>극비</CustomOptionButton>
      <CustomOptionButton variant="secondary" icon={<ShieldIcon />}>보안</CustomOptionButton>
      <CustomOptionButton variant="secondary" icon={<ShieldIcon />} selected>보안</CustomOptionButton>
      <CustomOptionButton variant="transparent">일반</CustomOptionButton>
      <CustomOptionButton variant="transparent" selected>일반</CustomOptionButton>
    </div>
  ),
};

/** Figma Form Option Button Group */
export const Group: Story = {
  render: function GroupStory() {
    const [level, setLevel] = useState("secret");
    return (
      <FormOptionButtonGroup
        label="보안 등급"
        required
        items={[
          { value: "secret", label: "극비", icon: <LockIcon />, variant: "primary" },
          { value: "security", label: "보안", icon: <ShieldIcon />, variant: "secondary" },
          { value: "normal", label: "일반", variant: "transparent" },
        ]}
        value={level}
        onChange={setLevel}
      />
    );
  },
};

import type { Meta, StoryObj } from "@storybook/react";
import { lightThemeClass } from "@lds/tokens";
import { IconButton } from ".";

const SettingsIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" />
  </svg>
);

/**
 * ## IconButton
 *
 * 아이콘만 있는 버튼 (Figma Icon Button). 글자가 없으니 `aria-label`을 꼭 넣으세요.
 *
 * ### Props
 * | Prop | Type | Default | Description |
 * |------|------|---------|-------------|
 * | `icon` | `ReactNode` | - | 아이콘 |
 * | `aria-label` | `string` | - | 스크린리더용 이름 (필수) |
 * | `variant` | `"primary" \| "neutral" \| "subtle"` | `"subtle"` | 색 (Figma Variant) |
 * | `size` | `"xSmall" \| "small" \| "medium" \| "large"` | `"medium"` | 크기 (26 · 32 · 38 · 40px) |
 */
const meta: Meta<typeof IconButton> = {
  title: "Components/IconButton",
  component: IconButton,
  decorators: [(Story) => <div className={lightThemeClass} style={{ padding: 24, background: "#ffffff" }}><Story /></div>],
  tags: ["autodocs"],
  args: { icon: <SettingsIcon />, "aria-label": "설정", variant: "subtle", size: "medium" },
  argTypes: {
    variant: { control: "select", options: ["primary", "neutral", "subtle"] },
    size: { control: "select", options: ["xSmall", "small", "medium", "large"] },
  },
};
export default meta;
type Story = StoryObj<typeof IconButton>;

export const TemplateCode: Story = {
  name: "Template Code",
  parameters: {
    docs: {
      source: {
        code: `import { IconButton } from "@lawkit/ui";

// 기본 (subtle / medium)
<IconButton icon={<SettingsIcon />} aria-label="설정" />

// 색 · 크기
<IconButton variant="primary" size="small" icon={<PlusIcon />} aria-label="추가" />
<IconButton variant="neutral" size="xSmall" icon={<CloseIcon />} aria-label="닫기" />`,
      },
    },
  },
};

export const Playground: Story = {};

/** Figma Variant × Size */
export const Variants: Story = {
  render: () => (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(4, max-content)", gap: 16, alignItems: "center" }}>
      {(["primary", "neutral", "subtle"] as const).map((variant) =>
        (["xSmall", "small", "medium", "large"] as const).map((size) => (
          <IconButton key={`${variant}-${size}`} variant={variant} size={size} icon={<SettingsIcon />} aria-label="설정" />
        )),
      )}
      {(["xSmall", "small", "medium", "large"] as const).map((size) => (
        <IconButton key={`disabled-${size}`} size={size} icon={<SettingsIcon />} aria-label="설정" disabled />
      ))}
    </div>
  ),
};

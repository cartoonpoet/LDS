import type { Meta, StoryObj } from "@storybook/react";
import { Button } from ".";
import { lightThemeClass } from "@lds/tokens";

const PieChartIcon = () => (
  <svg width="16" height="16" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M7.583 1.167v5.25h5.25A5.833 5.833 0 1 1 7.583 1.167Z" fill="currentColor" />
    <path d="M8.75.583v5.25H14A5.833 5.833 0 0 0 8.75.583Z" fill="currentColor" />
  </svg>
);

/**
 * ## Button
 *
 * 범용 버튼. Figma Button(Primary · Neutral · Subtle · Outline · Primary Outline)과 Button Danger를 따릅니다.
 * 아이콘만 있는 버튼은 `IconButton`을 쓰세요.
 *
 * ### Import
 * ```tsx
 * import { Button } from "@lawkit/ui";
 * ```
 *
 * ### Props
 * | Prop | Type | Default | Description |
 * |------|------|---------|-------------|
 * | `variant` | `"primary" \| "neutral" \| "subtle" \| "outline" \| "primaryOutline"` | `"primary"` | 모양 (Figma Variant) |
 * | `danger` | `boolean` | `false` | 위험 동작 (Figma Button Danger, primary · subtle) |
 * | `size` | `"small" \| "medium" \| "large"` | `"medium"` | 크기 (32 · 38 · 40px) |
 * | `iconStart` | `ReactNode` | - | 앞 아이콘 (Figma Icon Start) |
 * | `iconEnd` | `ReactNode` | - | 뒤 아이콘 (Figma Icon End) |
 * | `disabled` | `boolean` | `false` | 비활성화 |
 * | `...rest` | `ButtonHTMLAttributes` | - | 네이티브 button 속성 전달 |
 */
const meta: Meta<typeof Button> = {
  title: "Components/Button",
  component: Button,
  decorators: [(Story) => <div className={lightThemeClass} style={{ padding: 24, background: "#ffffff" }}><Story /></div>],
  tags: ["autodocs"],
  args: { children: "Button", variant: "primary", size: "medium" },
  argTypes: {
    variant: { control: "select", options: ["primary", "neutral", "subtle", "outline", "primaryOutline"], description: "모양 (Figma Variant)" },
    danger: { control: "boolean", description: "위험 동작 (primary · subtle)" },
    size: { control: "select", options: ["small", "medium", "large"], description: "크기" },
    disabled: { control: "boolean" },
  },
};
export default meta;
type Story = StoryObj<typeof Button>;

export const TemplateCode: Story = {
  name: "Template Code",
  parameters: {
    docs: {
      source: {
        code: `import { Button } from "@lawkit/ui";

// 기본 버튼 (primary)
<Button>확인</Button>

// 모양 (Figma Variant)
<Button variant="neutral">보조</Button>
<Button variant="subtle">더보기</Button>
<Button variant="outline">취소</Button>
<Button variant="primaryOutline">임시 저장</Button>

// 위험 동작
<Button danger>삭제</Button>
<Button variant="subtle" danger>삭제</Button>

// 크기 변경
<Button size="small">작은 버튼</Button>
<Button size="large">큰 버튼</Button>

// 아이콘 포함
<Button iconStart={<MyIcon />}>아이콘 버튼</Button>
<Button iconEnd={<ArrowIcon />}>다음</Button>

// 비활성화
<Button disabled>비활성화</Button>

// 이벤트 핸들러
<Button onClick={handleSubmit}>제출</Button>`,
      },
    },
  },
};

export const Playground: Story = {};

const VARIANTS = ["primary", "neutral", "subtle", "outline", "primaryOutline"] as const;

/** Figma Variant × Size */
export const Variants: Story = {
  render: () => (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(5, max-content)", gap: 12, alignItems: "center" }}>
      {(["small", "medium", "large"] as const).map((size) =>
        VARIANTS.map((variant) => (
          <Button key={`${size}-${variant}`} variant={variant} size={size} iconStart={<PieChartIcon />}>
            Button
          </Button>
        )),
      )}
    </div>
  ),
};

/** Figma State=Disabled */
export const Disabled: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 12 }}>
      {VARIANTS.map((variant) => (
        <Button key={variant} variant={variant} disabled>
          Button
        </Button>
      ))}
    </div>
  ),
};

/** Figma Button Danger — Primary · Subtle */
export const Danger: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 12 }}>
      <Button danger>삭제</Button>
      <Button variant="subtle" danger>삭제</Button>
      <Button danger disabled>삭제</Button>
    </div>
  ),
};

/** 아이콘 (Figma Icon Start · Icon End) */
export const WithIcons: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 12 }}>
      <Button iconStart={<PieChartIcon />}>Start</Button>
      <Button variant="outline" iconEnd={<PieChartIcon />}>End</Button>
    </div>
  ),
};

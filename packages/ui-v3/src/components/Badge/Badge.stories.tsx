import type { Meta, StoryObj } from "@storybook/react";
import { lightThemeClass } from "@lds/tokens";
import { Badge } from ".";

/**
 * ## Badge
 *
 * 개수와 상태를 작게 알리는 표시. Figma Fill Badge · Soft Badge · Outline Badge와 Icon Badge를 따릅니다.
 *
 * ### Props
 * | Prop | Type | Default | Description |
 * |------|------|---------|-------------|
 * | `variant` | `"fill" \| "soft" \| "outline"` | `"fill"` | 모양 (Figma Fill · Soft · Outline Badge) |
 * | `shape` | `"angled" \| "rounded"` | `"angled"` | 모서리 (Figma Shape) |
 * | `size` | `"medium" \| "small"` | `"medium"` | 크기 (24px · 18px) |
 * | `leadingIcon` | `ReactNode` | - | 앞 아이콘 |
 * | `iconOnly` | `boolean` | `false` | 정사각형 아이콘 배지 (아이콘 또는 글자 하나) |
 * | `dismissible` / `onDismiss` | `boolean` / `function` | - | 닫기 버튼 |
 */
const meta: Meta<typeof Badge> = {
  title: "Components/Badge",
  component: Badge,
  args: {
    children: "Label",
    variant: "fill",
    shape: "angled",
    size: "medium"
  },
  argTypes: {
    variant: { control: "select", options: ["fill", "soft", "outline"] },
    shape: { control: "select", options: ["angled", "rounded"] },
    size: { control: "select", options: ["medium", "small"] }
  },
  decorators: [
    Story => (
      <div className={lightThemeClass} style={{ padding: "24px", background: "#ffffff" }}>
        <Story />
      </div>
    )
  ],
  tags: ["autodocs"]
};

export default meta;

type Story = StoryObj<typeof meta>;

const StarIcon = () => (
  <svg width="100%" height="100%" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <path d="M8 1.5l1.9 4 4.4.5-3.3 3 .9 4.3L8 11.1 4.1 13.3l.9-4.3-3.3-3 4.4-.5z" />
  </svg>
);

export const TemplateCode: Story = {
  name: "Template Code",
  parameters: {
    docs: {
      source: {
        code: `import { Badge } from "@lawkit/ui";

// 기본 (fill / angled / medium)
<Badge>Label</Badge>

// 변형 · 모서리 · 크기
<Badge variant="soft" shape="rounded">Soft</Badge>
<Badge variant="outline">Outline</Badge>
<Badge size="small" shape="rounded">Small</Badge>

// 아이콘 + 닫기 버튼
<Badge leadingIcon={<MyIcon />}>아이콘</Badge>
<Badge dismissible onDismiss={handleDismiss}>닫기 가능</Badge>

// 아이콘 배지 (아이콘 또는 글자 하나)
<Badge iconOnly leadingIcon={<MyIcon />} aria-label="알림" />
<Badge iconOnly shape="rounded">A</Badge>`
      }
    }
  }
};

export const Playground: Story = {};

/** Figma Fill · Soft · Outline × Angled · Rounded */
export const Variants: Story = {
  render: () => (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, max-content)", gap: 12 }}>
      {(["angled", "rounded"] as const).map(shape =>
        (["fill", "soft", "outline"] as const).map(variant => (
          <Badge key={`${shape}-${variant}`} variant={variant} shape={shape} leadingIcon={<StarIcon />}>
            Label
          </Badge>
        ))
      )}
    </div>
  )
};

/** Size — Medium 24px · Small 18px */
export const Sizes: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
      <Badge shape="rounded" leadingIcon={<StarIcon />}>Label</Badge>
      <Badge shape="rounded" size="small">Label</Badge>
    </div>
  )
};

/** Figma Icon Fill · Soft · Outline Badge */
export const IconBadge: Story = {
  render: () => (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(4, max-content)", gap: 12 }}>
      {(["fill", "soft", "outline"] as const).map(variant => (
        <div key={variant} style={{ display: "contents" }}>
          <Badge iconOnly variant={variant}>A</Badge>
          <Badge iconOnly variant={variant} shape="rounded">A</Badge>
          <Badge iconOnly variant={variant} shape="rounded" leadingIcon={<StarIcon />} aria-label="즐겨찾기" />
          <Badge iconOnly variant={variant} leadingIcon={<StarIcon />} aria-label="즐겨찾기" />
        </div>
      ))}
    </div>
  )
};

export const Dismissible: Story = {
  args: {
    variant: "outline",
    shape: "rounded",
    dismissible: true
  }
};

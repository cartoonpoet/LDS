import type { Meta, StoryObj } from "@storybook/react";
import { lightThemeClass } from "@lds/tokens";
import { IconDot } from ".";
import { iconRegistry } from "../Icon";

const BookmarkIcon = iconRegistry.bookmark;
const BellIcon = iconRegistry.bell;

/**
 * ## IconDot
 *
 * 아이콘 오른쪽 위 새 소식 빨간 점 (Figma Icon Dot). 언제 점을 보일지는 화면에서 정합니다.
 *
 * ### Props
 * | Prop | Type | Default | Description |
 * |------|------|---------|-------------|
 * | `icon` | `ReactNode` | - | 아이콘 |
 * | `size` | `16 \| 20 \| 24 \| 32 \| 40 \| 48` | `24` | 아이콘 크기 (점 6 ~ 14) |
 * | `dot` | `boolean` | `true` | 점 표시 (Figma Show dot) |
 */
const meta: Meta<typeof IconDot> = {
  title: "Components/IconDot",
  component: IconDot,
  decorators: [(Story) => <div className={lightThemeClass} style={{ padding: 24, background: "#ffffff" }}><Story /></div>],
  tags: ["autodocs"],
  args: { icon: <BookmarkIcon />, size: 24, dot: true },
  argTypes: { size: { control: "select", options: [16, 20, 24, 32, 40, 48] } },
};
export default meta;
type Story = StoryObj<typeof IconDot>;

export const TemplateCode: Story = {
  name: "Template Code",
  parameters: {
    docs: {
      source: {
        code: `import { IconDot, IconButton } from "@lawkit/ui";

// 새 소식이 있을 때만 점
<IconDot icon={<BellIcon />} size={24} dot={hasNew} />

// 버튼 안에서 — 새 소식 여부는 이름으로 알려 주기
<IconButton
  icon={<IconDot icon={<BellIcon />} size={24} dot={hasNew} />}
  aria-label={hasNew ? "알림 (새 알림 있음)" : "알림"}
/>`,
      },
    },
  },
};

export const Playground: Story = {};

/** Figma Size 16 · 20 · 24 · 32 · 40 · 48 */
export const Sizes: Story = {
  render: () => (
    <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
      {([16, 20, 24, 32, 40, 48] as const).map((size) => (
        <IconDot key={size} size={size} icon={<BellIcon />} />
      ))}
    </div>
  ),
};

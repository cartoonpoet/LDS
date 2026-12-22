import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { lightThemeClass } from "@lds/tokens";
import { Chip } from ".";

/**
 * ## Chip
 *
 * 필터·선택값을 보여주는 칩. Figma Chip과 Option Chip(checkable)을 따릅니다.
 *
 * ### Props
 * | Prop | Type | Default | Description |
 * |------|------|---------|-------------|
 * | `variant` | `"outline" \| "soft" \| "fill"` | `"outline"` | Figma Style (soft는 Option Chip) |
 * | `shape` | `"rounded" \| "angled"` | `"rounded"` | Figma Type |
 * | `selected` | `boolean` | `false` | Figma State Active · Checked |
 * | `checkable` | `boolean` | `false` | Option Chip — 선택 시 체크 아이콘 |
 * | `leadingIcon` | `ReactNode` | - | 앞 아이콘 (Left Icon) |
 * | `dismissible` / `onDismiss` | `boolean` / `function` | - | 닫기 버튼 (Right Icon) |
 */
const meta: Meta<typeof Chip> = {
  title: "Components/Chip",
  component: Chip,
  args: {
    children: "Chip",
    variant: "outline",
    shape: "rounded"
  },
  argTypes: {
    variant: { control: "select", options: ["outline", "soft", "fill"] },
    shape: { control: "select", options: ["rounded", "angled"] }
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

const FileIcon = () => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M9 1.5H4a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V5.5z M9 1.5v4h4" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
  </svg>
);

export const TemplateCode: Story = {
  name: "Template Code",
  parameters: {
    docs: {
      source: {
        code: `import { Chip } from "@lawkit/ui";

// 기본 (outline / rounded)
<Chip>Option 1</Chip>

// 선택 상태 · 모양
<Chip selected>선택됨</Chip>
<Chip variant="fill" shape="angled">Fill</Chip>

// Option Chip (선택 시 체크 아이콘)
<Chip checkable selected onClick={toggle}>옵션</Chip>
<Chip checkable variant="soft">옵션</Chip>

// 아이콘 · 삭제
<Chip leadingIcon={<MyIcon />}>아이콘</Chip>
<Chip dismissible onDismiss={handleDismiss}>필터</Chip>`
      }
    }
  }
};

export const Playground: Story = {};

/** Figma Chip — Style × Type × State */
export const Variants: Story = {
  render: () => (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, max-content)", gap: 12 }}>
      {[false, true].map(selected => (
        <div key={String(selected)} style={{ display: "contents" }}>
          <Chip selected={selected}>Chip</Chip>
          <Chip variant="fill" selected={selected}>Chip</Chip>
          <Chip variant="fill" shape="angled" selected={selected}>Chip</Chip>
        </div>
      ))}
      <Chip leadingIcon={<FileIcon />}>Chip</Chip>
      <Chip dismissible>Chip</Chip>
      <Chip leadingIcon={<FileIcon />} dismissible>Chip</Chip>
    </div>
  )
};

/** Figma Option Chip — Outline · Soft · Fill (눌러서 체크) */
export const OptionChip: Story = {
  render: () => {
    const [checked, setChecked] = useState<Record<string, boolean>>({ soft: true });
    return (
      <div style={{ display: "flex", gap: 12, padding: 12, background: "#f2f4f6" }}>
        {(["outline", "soft", "fill"] as const).map(variant => (
          <Chip
            key={variant}
            checkable
            variant={variant}
            selected={Boolean(checked[variant])}
            onClick={() => setChecked(prev => ({ ...prev, [variant]: !prev[variant] }))}
          >
            Option
          </Chip>
        ))}
      </div>
    );
  }
};

export const Dismissible: Story = {
  args: { dismissible: true }
};

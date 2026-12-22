import type { Meta, StoryObj } from "@storybook/react";
import { lightThemeClass } from "@lds/tokens";
import { ProgressStep, ProgressStepper } from ".";
import { iconRegistry } from "../Icon";

const {
  save: SaveIcon,
  users: UsersIcon,
  userCheck: UserCheckIcon,
  signature: SignatureIcon,
  fileUpload: FileUploadIcon,
  fileCheck: FileCheckIcon,
  menu: MenuIcon,
} = iconRegistry;

/**
 * ## ProgressStep
 *
 * 업무 단계 (Figma Feedback / Progress Step)와 단계 흐름 `ProgressStepper` (Figma Stepper).
 * 단계 아이콘은 `Icon`의 업무 아이콘(save · userPlus · users · userCheck · signature · fileUpload 등)을 넣습니다.
 *
 * ### ProgressStep Props
 * | Prop | Type | Default | Description |
 * |------|------|---------|-------------|
 * | `icon` | `ReactNode` | - | 단계 아이콘 (Figma Variant) |
 * | `label` | `ReactNode` | - | 단계 이름 |
 * | `status` | `"completed" \| "inProgress" \| "scheduled"` | `"scheduled"` | 상태 |
 *
 * ### ProgressStepper Props
 * | Prop | Type | Default | Description |
 * |------|------|---------|-------------|
 * | `steps` | `{ key?, icon, label, status? }[]` | - | 단계 목록 |
 */
const meta: Meta<typeof ProgressStep> = {
  title: "Components/ProgressStep",
  component: ProgressStep,
  decorators: [(Story) => <div className={lightThemeClass} style={{ padding: 24, background: "#ffffff" }}><Story /></div>],
  tags: ["autodocs"],
  args: { icon: <UsersIcon />, label: "법무 검토", status: "inProgress" },
  argTypes: { status: { control: "select", options: ["completed", "inProgress", "scheduled"] } },
};
export default meta;
type Story = StoryObj<typeof ProgressStep>;

export const TemplateCode: Story = {
  name: "Template Code",
  parameters: {
    docs: {
      source: {
        code: `import { ProgressStepper, ProgressStep, Icon } from "@lawkit/ui";

<ProgressStepper
  steps={[
    { key: "save", icon: <Icon name="save" />, label: "임시 저장", status: "completed" },
    { key: "review", icon: <Icon name="users" />, label: "법무검토 중 외 3개", status: "completed" },
    { key: "confirm", icon: <Icon name="userCheck" />, label: "체결 품의 완료", status: "inProgress" },
    { key: "sign", icon: <Icon name="signature" />, label: "전자서명 중", status: "scheduled" },
  ]}
/>

// 단계 하나만
<ProgressStep icon={<Icon name="users" />} label="법무 검토" status="inProgress" />`,
      },
    },
  },
};

export const Playground: Story = {};

/** Figma Status Completed · Inprogress · Scheduled */
export const Statuses: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 32 }}>
      <ProgressStep icon={<UsersIcon />} label="법무 검토" status="completed" />
      <ProgressStep icon={<UsersIcon />} label="법무 검토" status="inProgress" />
      <ProgressStep icon={<UsersIcon />} label="법무 검토" status="scheduled" />
    </div>
  ),
};

/** Figma Stepper */
export const Stepper: StoryObj<typeof ProgressStepper> = {
  render: () => (
    <ProgressStepper
      steps={[
        { key: "save", icon: <SaveIcon />, label: "임시 저장", status: "completed" },
        { key: "review", icon: <MenuIcon />, label: "법무검토 중 외 3개", status: "completed" },
        { key: "confirm", icon: <UserCheckIcon />, label: "체결 품의 완료", status: "inProgress" },
        { key: "sign", icon: <SignatureIcon />, label: "전자서명 중", status: "scheduled" },
        { key: "upload", icon: <FileUploadIcon />, label: "사본 등록 완료", status: "scheduled" },
        { key: "done", icon: <FileCheckIcon />, label: "계약 종료", status: "scheduled" },
      ]}
    />
  ),
};

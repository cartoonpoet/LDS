import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { lightThemeClass } from "@lds/tokens";
import { BottomInput } from ".";
import { IconButton } from "../IconButton";
import { FileAttachBadge } from "../FileUpload";
import { iconRegistry } from "../Icon";

const Bold = iconRegistry.editorBold;
const Italic = iconRegistry.editorItalic;
const Underline = iconRegistry.underline;
const Clip = iconRegistry.paperclip;
const Image = iconRegistry.imageOutlined;

/**
 * ## BottomInput
 *
 * 화면 아래 글 입력 칸 (Figma Bottom Input). 도구 줄 · 첨부 · 왼쪽 아래 동작은 자리만 열어 두고 넣는 쪽이 채웁니다.
 *
 * ### Props
 * | Prop | Type | Default | Description |
 * |------|------|---------|-------------|
 * | `value` / `defaultValue` / `onChange` | `string` | - | 입력 글 |
 * | `onSubmit` | `(value) => void` | - | 등록 버튼 (글이 없으면 꺼짐) |
 * | `submitLabel` | `ReactNode` | `"등록"` | 등록 버튼 글자 |
 * | `toolbar` | `ReactNode` | - | 위 도구 줄 |
 * | `attachments` | `ReactNode` | - | 첨부 파일 |
 * | `actions` | `ReactNode` | - | 왼쪽 아래 동작 버튼 |
 */
const meta: Meta<typeof BottomInput> = {
  title: "Components/BottomInput",
  component: BottomInput,
  decorators: [(Story) => <div className={lightThemeClass} style={{ padding: 24, background: "#ffffff" }}><Story /></div>],
  tags: ["autodocs"],
  args: { placeholder: "질문을 입력해 주세요.", "aria-label": "질문" },
};
export default meta;
type Story = StoryObj<typeof BottomInput>;

export const TemplateCode: Story = {
  name: "Template Code",
  parameters: {
    docs: {
      source: {
        code: `import { BottomInput, IconButton, FileAttachBadge } from "@lawkit/ui";

const [text, setText] = useState("");

<BottomInput
  aria-label="질문"
  placeholder="질문을 입력해 주세요."
  value={text}
  onChange={setText}
  onSubmit={handleSubmit}
  toolbar={<EditorToolbar />}
  attachments={files.map((f) => <FileAttachBadge key={f.name} filename={f.name} onRemove={() => remove(f)} />)}
  actions={<IconButton size="small" icon={<ClipIcon />} aria-label="파일 첨부" />}
/>`,
      },
    },
  },
};

const toolbar = (
  <>
    <IconButton size="xSmall" variant="subtle" icon={<Bold />} aria-label="굵게" />
    <IconButton size="xSmall" variant="subtle" icon={<Italic />} aria-label="기울임" />
    <IconButton size="xSmall" variant="subtle" icon={<Underline />} aria-label="밑줄" />
  </>
);
const actions = (
  <>
    <IconButton size="small" variant="neutral" icon={<Clip />} aria-label="파일 첨부" />
    <IconButton size="small" variant="neutral" icon={<Image />} aria-label="사진 첨부" />
  </>
);

/** Figma Type=Default */
export const Default: Story = {
  render: (args) => <BottomInput {...args} toolbar={toolbar} actions={actions} />,
};

/** Figma Type=Active — 글 · 첨부가 있는 상태 */
export const WithContent: Story = {
  render: function WithContentStory(args) {
    const [text, setText] = useState("甲은 본인 소유 A토지를 乙에게 매도하는 매매계약을 체결하였습니다.\n그 뒤 乙이 위 토지상에 건축물을 신축하였지만, 매매대금 잔액을 지급하지 않았습니다.");
    return (
      <BottomInput
        {...args}
        value={text}
        onChange={setText}
        submitLabel="저장"
        toolbar={toolbar}
        actions={actions}
        attachments={<FileAttachBadge filename="토지매매 계약서_20240704.pdf" onRemove={() => {}} />}
      />
    );
  },
};

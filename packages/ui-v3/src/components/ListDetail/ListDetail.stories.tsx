import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { lightThemeClass } from "@lds/tokens";
import { ListDetail, ListDetailItem } from ".";
import { Input } from "../Input";
import { Badge } from "../Badge";
import { Button } from "../Button";
import { EmptyState } from "../EmptyState";
import { iconRegistry } from "../Icon";

const SearchIcon = iconRegistry.search;
const InboxIcon = iconRegistry.inbox;

const groups = [
  { code: "REQ_TYPE", name: "요청 유형" },
  { code: "DEPLOY_ENV", name: "반영 환경" },
  { code: "DEPLOY_ID_TYPE", name: "반영 식별자 유형" },
  { code: "ISSUE_STATUS", name: "이슈 상태" },
  { code: "ROLE", name: "권한" },
];

/**
 * ## ListDetail
 *
 * 목록 + 상세 (Figma List Detail). 왼쪽 목록(너비 300)에서 고르면 오른쪽에 상세를 보여 줍니다.
 *
 * ### ListDetail Props
 * | Prop | Type | Default | Description |
 * |------|------|---------|-------------|
 * | `title` | `ReactNode` | - | 목록 제목 |
 * | `count` | `ReactNode` | - | 개수 (Figma Show count) |
 * | `action` | `ReactNode` | - | 제목 오른쪽 버튼 (Figma Show action) |
 * | `search` | `ReactNode` | - | 검색 칸 (Figma Show search) |
 * | `list` | `ReactNode` | - | ListDetailItem 목록 |
 * | `detail` | `ReactNode` | - | 오른쪽 상세 |
 *
 * ### ListDetailItem Props
 * | Prop | Type | Default | Description |
 * |------|------|---------|-------------|
 * | `title` | `ReactNode` | - | 이름 |
 * | `meta` | `ReactNode` | - | 영문명 · 코드 (넘치면 말줄임) |
 * | `warning` | `boolean` | `false` | 앞 경고 아이콘 |
 * | `badge` | `ReactNode` | - | 오른쪽 배지 |
 * | `selected` | `boolean` | `false` | 고른 항목 |
 */
const meta: Meta<typeof ListDetail> = {
  title: "Components/ListDetail",
  component: ListDetail,
  decorators: [(Story) => <div className={lightThemeClass} style={{ padding: 24, background: "#f2f4f6" }}><Story /></div>],
  tags: ["autodocs"],
};
export default meta;
type Story = StoryObj<typeof ListDetail>;

export const TemplateCode: Story = {
  name: "Template Code",
  parameters: {
    docs: {
      source: {
        code: `import { ListDetail, ListDetailItem, Input } from "@lawkit/ui";

const [selected, setSelected] = useState("REQ_TYPE");

<ListDetail
  title="코드 그룹"
  count={groups.length}
  search={<Input placeholder="검색" aria-label="코드 그룹 검색" />}
  list={groups.map((g) => (
    <ListDetailItem
      key={g.code}
      title={g.name}
      meta={g.code}
      selected={g.code === selected}
      onClick={() => setSelected(g.code)}
    />
  ))}
  detail={<CodeGroupDetail code={selected} />}
/>`,
      },
    },
  },
};

/** Figma List Detail — 사용 예시 */
export const Example: Story = {
  render: function ExampleStory() {
    const [selected, setSelected] = useState("REQ_TYPE");
    return (
      <ListDetail
        title="코드 그룹"
        style={{ height: 380 }}
        search={<Input placeholder="검색" aria-label="코드 그룹 검색" rightIcon={<SearchIcon width={16} height={16} />} />}
        list={groups.map((g) => (
          <ListDetailItem key={g.code} title={g.name} meta={g.code} selected={g.code === selected} onClick={() => setSelected(g.code)} />
        ))}
        detail={
          <EmptyState icon={<InboxIcon width={28} height={28} />} title="왼쪽에서 항목을 고르세요" description="고른 항목의 상세가 여기에 표시됩니다." />
        }
      />
    );
  },
};

/** Figma Show count · Show action · Show warning · Show badge */
export const WithOptions: Story = {
  render: () => (
    <ListDetail
      title="코드 그룹"
      count={7}
      action={<Button variant="subtle" size="small">추가</Button>}
      list={
        <>
          <ListDetailItem title="요청 유형" meta="REQ_TYPE" selected />
          <ListDetailItem title="반영 환경" meta="DEPLOY_ENV" warning />
          <ListDetailItem title="이슈 상태" meta="ISSUE_STATUS" badge={<Badge variant="soft" shape="rounded" size="small">신규</Badge>} />
          <ListDetailItem title="권한" />
        </>
      }
    />
  ),
};

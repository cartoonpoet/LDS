# @lawkit/ui

Law.ai Design System -- React component library with built-in design tokens.

## Install

```bash
npm install @lawkit/ui
```

## Quick Start

```tsx
import { Button, lightThemeClass } from "@lawkit/ui";
import "@lawkit/ui/style.css";

function App() {
  return (
    <div className={lightThemeClass}>
      <Button color="primary" size="medium">
        Click me
      </Button>
    </div>
  );
}
```

> `lightThemeClass`를 루트에 적용하면 디자인 토큰(색상, 간격, 타이포 등)이 CSS 변수로 주입됩니다.

## Components (38+)

### Layout & Navigation
`Tabs` `NavigationTab` `ButtonTab` `ChipsNavigation` `Pagination` `Collapse`

### Data Display
`Card` `DataTable` `ListGroup` `TreeView` `Avatar` `AvatarGroup` `Mention` `Widget` `ProgressBar` `StepBar` `Skeleton` `Spinner`

### Form
`Button` `ButtonGroup` `IconButtonGroup` `Input` `InputGroup` `MultiSelect` `Dropdown` `TagSelect` `NumberInput` `Checkbox` `Radio` `RadioGroup` `Switch` `Slider` `RangeSlider` `DatePicker` `DateRangePicker` `FileUploadArea`

### Feedback & Overlay
`Modal` `SweetAlert` `Toast` `Alert` `Tooltip` `Popover` `InfoPopover` `ChartTooltip` `CalendarPopover`

## Theming

### Default Theme

`lightThemeClass`를 적용하면 기본 테마가 활성화됩니다.

### Custom Theme

`createLdsThemeVars()`로 브랜드 컬러를 오버라이드할 수 있습니다:

```tsx
import { createLdsThemeVars } from "@lawkit/ui";

const customTheme = createLdsThemeVars({
  accentPrimary: "#E91E63",
  accentSuccess: "#4CAF50",
  accentDanger: "#F44336",
  accentWarning: "#FF9800",
});

function App() {
  return (
    <div className={lightThemeClass} style={customTheme}>
      {/* 커스텀 테마 적용 */}
    </div>
  );
}
```

## CSS Import

반드시 스타일시트를 import 해야 합니다:

```tsx
import "@lawkit/ui/style.css";
```

## 0.3.0 바뀐 점

Button · Badge · Chip을 Figma(Law-ai_Design-System) 구조에 맞췄습니다. 예전 props는 남기지 않았으니 아래처럼 바꿔 주세요.

**Button** — `color` · `shape`가 없어지고 `variant`가 Figma 5종으로 바뀌었습니다.

| 예전 | 지금 |
|------|------|
| `<Button>` (color primary) | `<Button>` (variant `primary`) |
| `color="secondary"` | `variant="neutral"` |
| `variant="outline" color="secondary"` | `variant="outline"` |
| `variant="outline"` (primary) | `variant="primaryOutline"` |
| `color="danger"` | `danger` |
| `color="success"` · `warning` · `info` · `dark` | 없음 (Figma에 없음) |
| `shape="round"` | 없음 |
| `iconLeft` · `iconRight` | `iconStart` · `iconEnd` |

새 값: `variant="subtle"`(글자만), `variant="subtle" danger`. 아이콘만 있는 버튼은 새 `IconButton`을 쓰세요.

**Badge** — `tone`이 없어지고 Figma 모양을 고릅니다.

| 예전 | 지금 |
|------|------|
| `variant="filled"` | `variant="fill"` |
| `variant="muted"` | `variant="soft"` |
| `variant="outline"` | `variant="outline"` (회색 테두리) |
| `tone="primary"` · `"neutral"` | 없음 |

새 값: `shape="angled" | "rounded"`, `size="medium" | "small"`. 글자 크기가 10px에서 13px(Label md)로 커졌습니다.

**Chip** — `variant="outline" | "soft" | "fill"`, `shape="rounded" | "angled"`가 생겼습니다. 기본 모양이 Figma Outline(파란 테두리)으로 바뀌었고, `checkable`은 Figma Option Chip 모양입니다.

**Pagination** — 기존 코드는 그대로 동작합니다. `type`(numbers · iconAndText · icons · onlyIcons)과 `size`가 생겼고, `totalCount`를 넣으면 Figma Count처럼 왼쪽에 "총 N건", 가운데에 페이지가 놓입니다.

**새 컴포넌트 (Figma에만 있던 것)** — `IconButton`, `FormLabel`, `FormTable` · `FormTableRow`, `SearchSelect`, `CustomOptionButton` · `FormOptionButtonGroup`, `BottomInput`, `ListDetail` · `ListDetailItem`, `IconDot`, `ProgressStep` · `ProgressStepper`, `ComparisonTable` · `ComparisonTableMark`.

## 0.2.0 바뀐 점

토큰 이름을 Figma(Law-ai_Design-System) 이름에 맞췄습니다. 예전 이름은 남기지 않았으니 아래처럼 바꿔 주세요.

**간격** — `themeVars.spacing.xN` → `themeVars.space[N]`

| 예전 | 새 이름 |
|------|---------|
| `spacing.x1` · `x2` · `x3` | `space[4]` · `space[8]` · `space[12]` |
| `spacing.x4` · `x5` · `x6` | `space[16]` · `space[20]` · `space[24]` |

새로 생긴 값: `space[0]` `[2]` `[6]` `[32]` `[40]` `[48]`

**둥글기** — `themeVars.radius.sm` · `md` · `lg` → `radius[4]` · `radius[6]` · `radius[8]` (그 밖에 `[0]` `[2]` `[5]` `[12]` `[16]`)

**레이아웃 props** — `Box` · `HStack` · `VStack` · `Grid`의 `p` · `px` · `py` · `gap` · `rowGap` · `columnGap` · `radius`는 숫자로 넘깁니다.

```tsx
// 예전
<HStack gap="x2"><Box p="x4" radius="md" /></HStack>
// 지금
<HStack gap={8}><Box p={16} radius={6} /></HStack>
```

**테마 입력** — `createLdsThemeVars({ spacing })` → `createLdsThemeVars({ space })` (키는 `0`~`48`)

**글자색** — Figma `color/text/secondary`에 맞춰 `themeVars.color.textSecondary`가 `#000`에서 `#495057`로 바뀌었습니다. 본문·라벨 글자처럼 검정이 필요하면 `themeVars.color.bodyText`(Figma `color/theme/body-text`)를 쓰세요.

**반응형** — `sprinkles`의 `desktop` 기준이 1280px에서 1200px(Figma `lg`)로 바뀌었습니다.

## Requirements

- React 18.2+ or React 19
- ES modules (`"type": "module"`)

## License

MIT

import type { Meta, StoryObj } from "@storybook/react";
import { lightThemeClass, defaultSpaceTokens, defaultRadiusTokens, defaultShadowTokens } from "@lds/tokens";
import { SectionTitle, SpacingBar, RadiusSwatch, ShadowSwatch } from "./docHelpers";

/**
 * ## Layout
 *
 * space(`defaultSpaceTokens`) / radius(`defaultRadiusTokens`) / shadow(`defaultShadowTokens`) 토큰을
 * 실제 모양(막대 길이 / 둥근 모서리 박스 / 그림자 박스)으로 확인할 수 있습니다.
 */
const meta: Meta = {
  title: "Tokens/Layout",
  decorators: [
    (Story) => (
      <div className={lightThemeClass} style={{ padding: 24, backgroundColor: "#ffffff" }}>
        <Story />
      </div>
    ),
  ],
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj;

type ShadowTree = { [key: string]: string | ShadowTree };

const flattenShadows = (tree: ShadowTree, prefix = ""): [string, string][] =>
  Object.entries(tree).flatMap(([key, value]) => {
    const name = prefix ? `${prefix}.${key}` : key;
    if (typeof value === "string") return [[name, value] as [string, string]];
    return flattenShadows(value, name);
  });

export const Space: Story = {
  render: () => (
    <div>
      <SectionTitle>Space</SectionTitle>
      {Object.entries(defaultSpaceTokens).map(([key, value]) => (
        <SpacingBar key={key} name={key} value={value} />
      ))}
    </div>
  ),
};

export const Radius: Story = {
  render: () => (
    <div>
      <SectionTitle>Radius</SectionTitle>
      <div style={{ display: "flex", flexWrap: "wrap", rowGap: 24 }}>
        {Object.entries(defaultRadiusTokens).map(([key, value]) => (
          <RadiusSwatch key={key} name={key} value={value} />
        ))}
      </div>
    </div>
  ),
};

export const Shadow: Story = {
  render: () => (
    <div>
      <SectionTitle>Shadow</SectionTitle>
      <div style={{ display: "flex", flexWrap: "wrap", rowGap: 24 }}>
        {flattenShadows(defaultShadowTokens).map(([key, value]) => (
          <ShadowSwatch key={key} name={key} value={value} />
        ))}
      </div>
    </div>
  ),
};

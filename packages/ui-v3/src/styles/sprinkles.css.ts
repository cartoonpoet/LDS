import { createSprinkles, defineProperties } from "@vanilla-extract/sprinkles";
import { breakpointTokens, themeVars } from "@lds/tokens";

const layoutProperties = defineProperties({
  conditions: {
    mobile: {},
    tablet: {
      "@media": `screen and (min-width: ${breakpointTokens.sm}px)`
    },
    desktop: {
      "@media": `screen and (min-width: ${breakpointTokens.lg}px)`
    }
  },
  defaultCondition: "mobile",
  responsiveArray: ["mobile", "tablet", "desktop"],
  properties: {
    display: ["none", "block", "inline-flex", "flex", "grid"],
    alignItems: ["stretch", "center"],
    justifyContent: ["flex-start", "center", "space-between"],
    width: ["100%"],
    gap: themeVars.space
  }
});

export const sprinkles = createSprinkles(layoutProperties);

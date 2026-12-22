import { createTheme, globalStyle } from "@vanilla-extract/css";
import { themeVars } from "../contracts/theme-contract.css";
import { defaultColorTokens } from "../foundation/color-palette";
import { defaultSpaceTokens } from "../foundation/spacing-scale";
import { defaultRadiusTokens } from "../foundation/radius-scale";
import { defaultTypographyTokens } from "../foundation/typography-scale";
import { defaultShadowTokens } from "../foundation/shadow-scale";
import { defaultSizeTokens } from "../foundation/size-scale";
import { defaultDurationTokens } from "../foundation/duration-scale";
import { defaultEasingTokens } from "../foundation/easing-scale";

export const defaultThemeValues = {
  color: defaultColorTokens,
  space: defaultSpaceTokens,
  radius: defaultRadiusTokens,
  font: defaultTypographyTokens,
  shadow: defaultShadowTokens,
  size: defaultSizeTokens,
  duration: defaultDurationTokens,
  easing: defaultEasingTokens
};

export const lightThemeClass = createTheme(themeVars, defaultThemeValues);

globalStyle(`.${lightThemeClass}`, {
  fontFamily: themeVars.font.family,
  color: themeVars.color.textPrimary,
});

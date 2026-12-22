import { assignInlineVars } from "@vanilla-extract/dynamic";
import type { LdsColorTokens } from "../foundation/color-palette";
import { defaultColorTokens } from "../foundation/color-palette";
import type { LdsSpaceTokens } from "../foundation/spacing-scale";
import { defaultSpaceTokens } from "../foundation/spacing-scale";
import { themeVars } from "../contracts/theme-contract.css";

export type LdsThemeInput = {
  color?: Partial<LdsColorTokens>;
  space?: Partial<LdsSpaceTokens>;
};

export function createLdsThemeVars(input: LdsThemeInput = {}) {
  const color = {
    ...defaultColorTokens,
    ...input.color
  };

  /* 브랜드 색만 바꾸면 그라데이션 끝색도 같은 색으로 (Law.ai 파랑과 섞이지 않게) */
  const gradientPrimaryTo =
    input.color?.gradientPrimaryTo ?? input.color?.accentPrimary ?? defaultColorTokens.gradientPrimaryTo;

  const space = {
    ...defaultSpaceTokens,
    ...input.space
  };

  return assignInlineVars({
    [themeVars.color.accentPrimary]: color.accentPrimary,
    [themeVars.color.accentPrimaryHover]: color.accentPrimaryHover,
    [themeVars.color.accentPrimaryActive]: color.accentPrimaryActive,
    [themeVars.color.gradientPrimaryTo]: gradientPrimaryTo,
    [themeVars.color.accentSecondary]: color.accentSecondary,
    [themeVars.color.accentSecondaryHover]: color.accentSecondaryHover,
    [themeVars.color.accentSecondaryActive]: color.accentSecondaryActive,
    [themeVars.color.accentSuccess]: color.accentSuccess,
    [themeVars.color.accentSuccessHover]: color.accentSuccessHover,
    [themeVars.color.accentSuccessActive]: color.accentSuccessActive,
    [themeVars.color.accentDanger]: color.accentDanger,
    [themeVars.color.accentDangerHover]: color.accentDangerHover,
    [themeVars.color.accentDangerActive]: color.accentDangerActive,
    [themeVars.color.accentWarning]: color.accentWarning,
    [themeVars.color.accentWarningHover]: color.accentWarningHover,
    [themeVars.color.accentWarningActive]: color.accentWarningActive,
    [themeVars.color.accentInfo]: color.accentInfo,
    [themeVars.color.accentInfoHover]: color.accentInfoHover,
    [themeVars.color.accentInfoActive]: color.accentInfoActive,
    [themeVars.color.accentDark]: color.accentDark,
    [themeVars.color.accentDarkHover]: color.accentDarkHover,
    [themeVars.color.accentDarkActive]: color.accentDarkActive,
    [themeVars.color.neutralBackground]: color.neutralBackground,
    [themeVars.color.neutralSurface]: color.neutralSurface,
    [themeVars.color.neutralSurfaceAlt]: color.neutralSurfaceAlt,
    [themeVars.color.neutralSurfaceRaised]: color.neutralSurfaceRaised,
    [themeVars.color.neutralBorder]: color.neutralBorder,
    [themeVars.color.neutralBorderStrong]: color.neutralBorderStrong,
    [themeVars.color.neutralDisabled]: color.neutralDisabled,
    [themeVars.color.textPrimary]: color.textPrimary,
    [themeVars.color.textHeading]: color.textHeading,
    [themeVars.color.bodyText]: color.bodyText,
    [themeVars.color.textSecondary]: color.textSecondary,
    [themeVars.color.textMuted]: color.textMuted,
    [themeVars.color.textDisabled]: color.textDisabled,
    [themeVars.color.textInverse]: color.textInverse,
    [themeVars.color.focusRing]: color.focusRing,
    [themeVars.space[0]]: space[0],
    [themeVars.space[2]]: space[2],
    [themeVars.space[4]]: space[4],
    [themeVars.space[6]]: space[6],
    [themeVars.space[8]]: space[8],
    [themeVars.space[12]]: space[12],
    [themeVars.space[16]]: space[16],
    [themeVars.space[20]]: space[20],
    [themeVars.space[24]]: space[24],
    [themeVars.space[32]]: space[32],
    [themeVars.space[40]]: space[40],
    [themeVars.space[48]]: space[48]
  });
}

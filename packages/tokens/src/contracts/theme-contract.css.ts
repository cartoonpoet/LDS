import { createThemeContract } from "@vanilla-extract/css";

export const themeVars = createThemeContract({
  color: {
    accentPrimary: null,
    accentPrimaryHover: null,
    accentPrimaryActive: null,
    gradientPrimaryTo: null,
    accentSecondary: null,
    accentSecondaryHover: null,
    accentSecondaryActive: null,
    accentSuccess: null,
    accentSuccessHover: null,
    accentSuccessActive: null,
    accentDanger: null,
    accentDangerHover: null,
    accentDangerActive: null,
    accentWarning: null,
    accentWarningHover: null,
    accentWarningActive: null,
    accentInfo: null,
    accentInfoHover: null,
    accentInfoActive: null,
    accentDark: null,
    accentDarkHover: null,
    accentDarkActive: null,
    neutralBackground: null,
    neutralSurface: null,
    neutralSurfaceAlt: null,
    neutralSurfaceRaised: null,
    neutralBorder: null,
    neutralBorderStrong: null,
    neutralDisabled: null,
    textPrimary: null,
    textHeading: null,
    bodyText: null,
    textSecondary: null,
    textMuted: null,
    textDisabled: null,
    textInverse: null,
    focusRing: null
  },
  space: {
    0: null,
    2: null,
    4: null,
    6: null,
    8: null,
    12: null,
    16: null,
    20: null,
    24: null,
    32: null,
    40: null,
    48: null
  },
  radius: {
    0: null,
    2: null,
    4: null,
    5: null,
    6: null,
    8: null,
    12: null,
    16: null
  },
  font: {
    family: null,
    sizeSm: null,
    sizeMd: null,
    sizeLg: null,
    weightRegular: null,
    weightMedium: null,
    weightBold: null
  },
  shadow: {
    focus: null,
    raised: null,
    modal: null,
    buttonShadow: {
      primary: null,
      secondary: null,
      success: null,
      danger: null,
      warning: null,
      info: null,
      dark: null
    },
    radiosShadow: {
      primary: null,
      success: null,
      danger: null,
      info: null,
      warning: null
    },
    modalShadow: {
      card: null,
      stickyArea: null,
      popover: null
    },
    variantShadow: {
      chat: null
    },
    app: {
      shadow1: null,
      shadow2: null,
      bottomShadow: null
    },
    navigationShadow: {
      gnb: null
    },
    shadow8: null
  },
  size: {
    button: {
      small: null,
      medium: null,
      large: null
    }
  },
  duration: {
    fast: null,
    base: null,
    slow: null,
    slower: null
  },
  easing: {
    standard: null,
    linear: null,
    decelerate: null,
    emphasized: null,
    spring: null
  }
});

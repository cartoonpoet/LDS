import {
  fontFamilyTokens,
  fontSizeScale,
  fontWeightScale,
  letterSpacingScale,
  lineHeightScale
} from "../foundation/typography-scale";

export const textStyles = {
  display: {
    1: {
      fontFamily: fontFamilyTokens.pretendard,
      fontSize: fontSizeScale[84],
      fontWeight: fontWeightScale.regular,
      lineHeight: lineHeightScale[121],
      letterSpacing: letterSpacingScale.normal
    },
    2: {
      fontFamily: fontFamilyTokens.pretendard,
      fontSize: fontSizeScale[77],
      fontWeight: fontWeightScale.regular,
      lineHeight: lineHeightScale[122],
      letterSpacing: letterSpacingScale.normal
    },
    3: {
      fontFamily: fontFamilyTokens.pretendard,
      fontSize: fontSizeScale[63],
      fontWeight: fontWeightScale.regular,
      lineHeight: lineHeightScale[122],
      letterSpacing: letterSpacingScale.normal
    },
    4: {
      fontFamily: fontFamilyTokens.pretendard,
      fontSize: fontSizeScale[49],
      fontWeight: fontWeightScale.regular,
      lineHeight: lineHeightScale[122],
      letterSpacing: letterSpacingScale.normal
    }
  },
  heading: {
    h1: { fontFamily: fontFamilyTokens.pretendard, fontSize: fontSizeScale[28], fontWeight: fontWeightScale.bold, lineHeight: lineHeightScale[121], letterSpacing: letterSpacingScale.normal },
    h2: { fontFamily: fontFamilyTokens.pretendard, fontSize: fontSizeScale[24], fontWeight: fontWeightScale.bold, lineHeight: lineHeightScale[121], letterSpacing: letterSpacingScale.normal },
    h3: { fontFamily: fontFamilyTokens.pretendard, fontSize: fontSizeScale[21], fontWeight: fontWeightScale.bold, lineHeight: lineHeightScale[124], letterSpacing: letterSpacingScale.normal },
    h4: { fontFamily: fontFamilyTokens.pretendard, fontSize: fontSizeScale[18], fontWeight: fontWeightScale.bold, lineHeight: lineHeightScale[139], letterSpacing: letterSpacingScale.normal },
    h4Underline: { fontFamily: fontFamilyTokens.pretendard, fontSize: fontSizeScale[18], fontWeight: fontWeightScale.bold, lineHeight: lineHeightScale[139], letterSpacing: letterSpacingScale.normal, textDecoration: "underline" },
    h5: { fontFamily: fontFamilyTokens.pretendard, fontSize: fontSizeScale[15], fontWeight: fontWeightScale.bold, lineHeight: lineHeightScale[160], letterSpacing: letterSpacingScale.normal },
    h6: { fontFamily: fontFamilyTokens.pretendard, fontSize: fontSizeScale[14], fontWeight: fontWeightScale.bold, lineHeight: lineHeightScale[164], letterSpacing: letterSpacingScale.normal },
    h6Underline: { fontFamily: fontFamilyTokens.pretendard, fontSize: fontSizeScale[14], fontWeight: fontWeightScale.bold, lineHeight: lineHeightScale[164], letterSpacing: letterSpacingScale.normal, textDecoration: "underline" },
    h7: { fontFamily: fontFamilyTokens.pretendard, fontSize: fontSizeScale[13], fontWeight: fontWeightScale.bold, lineHeight: lineHeightScale[162], letterSpacing: letterSpacingScale.normal }
  },
  appTitle: {
    large: { fontFamily: fontFamilyTokens.pretendard, fontSize: fontSizeScale[22], fontWeight: fontWeightScale.bold, lineHeight: lineHeightScale[127], letterSpacing: letterSpacingScale.normal },
    heading: { fontFamily: fontFamilyTokens.pretendard, fontSize: fontSizeScale[18], fontWeight: fontWeightScale.bold, lineHeight: lineHeightScale[133], letterSpacing: letterSpacingScale.normal },
    medium: { fontFamily: fontFamilyTokens.pretendard, fontSize: fontSizeScale[16], fontWeight: fontWeightScale.bold, lineHeight: lineHeightScale[150], letterSpacing: letterSpacingScale.normal },
    small: { fontFamily: fontFamilyTokens.pretendard, fontSize: fontSizeScale[12], fontWeight: fontWeightScale.bold, lineHeight: lineHeightScale[133], letterSpacing: letterSpacingScale.normal },
    description: { fontFamily: fontFamilyTokens.pretendard, fontSize: fontSizeScale[10], fontWeight: fontWeightScale.bold, lineHeight: lineHeightScale[120], letterSpacing: letterSpacingScale.normal }
  },
  appLabel: {
    heading: { fontFamily: fontFamilyTokens.pretendard, fontSize: fontSizeScale[18], fontWeight: fontWeightScale.semibold, lineHeight: lineHeightScale[133], letterSpacing: letterSpacingScale.normal },
    large: { fontFamily: fontFamilyTokens.pretendard, fontSize: fontSizeScale[16], fontWeight: fontWeightScale.semibold, lineHeight: lineHeightScale[150], letterSpacing: letterSpacingScale.normal },
    medium: { fontFamily: fontFamilyTokens.pretendard, fontSize: fontSizeScale[14], fontWeight: fontWeightScale.semibold, lineHeight: lineHeightScale[143], letterSpacing: letterSpacingScale.normal },
    small: { fontFamily: fontFamilyTokens.pretendard, fontSize: fontSizeScale[12], fontWeight: fontWeightScale.semibold, lineHeight: lineHeightScale[133], letterSpacing: letterSpacingScale.normal },
    description: { fontFamily: fontFamilyTokens.pretendard, fontSize: fontSizeScale[10], fontWeight: fontWeightScale.semibold, lineHeight: lineHeightScale[120], letterSpacing: letterSpacingScale.normal }
  },
  appBody: {
    heading: { fontFamily: fontFamilyTokens.pretendard, fontSize: fontSizeScale[18], fontWeight: fontWeightScale.medium, lineHeight: lineHeightScale[133], letterSpacing: letterSpacingScale.normal },
    large: { fontFamily: fontFamilyTokens.pretendard, fontSize: fontSizeScale[16], fontWeight: fontWeightScale.medium, lineHeight: lineHeightScale[150], letterSpacing: letterSpacingScale.normal },
    medium: { fontFamily: fontFamilyTokens.pretendard, fontSize: fontSizeScale[14], fontWeight: fontWeightScale.medium, lineHeight: lineHeightScale[143], letterSpacing: letterSpacingScale.normal },
    small: { fontFamily: fontFamilyTokens.pretendard, fontSize: fontSizeScale[12], fontWeight: fontWeightScale.medium, lineHeight: lineHeightScale[133], letterSpacing: letterSpacingScale.normal },
    description: { fontFamily: fontFamilyTokens.pretendard, fontSize: fontSizeScale[10], fontWeight: fontWeightScale.medium, lineHeight: lineHeightScale[120], letterSpacing: letterSpacingScale.normal }
  },
  bodyParagraph: {
    lead: { fontFamily: fontFamilyTokens.pretendard, fontSize: fontSizeScale[16], fontWeight: fontWeightScale.medium, lineHeight: lineHeightScale[150], letterSpacing: letterSpacingScale.normal },
    leadBold: { fontFamily: fontFamilyTokens.pretendard, fontSize: fontSizeScale[16], fontWeight: fontWeightScale.bold, lineHeight: lineHeightScale[150], letterSpacing: letterSpacingScale.normal },
    bold: { fontFamily: fontFamilyTokens.pretendard, fontSize: fontSizeScale[14], fontWeight: fontWeightScale.bold, lineHeight: lineHeightScale[150], letterSpacing: letterSpacingScale.normal },
    semiBold: { fontFamily: fontFamilyTokens.pretendard, fontSize: fontSizeScale[14], fontWeight: fontWeightScale.semibold, lineHeight: lineHeightScale[150], letterSpacing: letterSpacingScale.normal },
    regular: { fontFamily: fontFamilyTokens.pretendard, fontSize: fontSizeScale[14], fontWeight: fontWeightScale.regular, lineHeight: lineHeightScale[150], letterSpacing: letterSpacingScale.normal },
    default: { fontFamily: fontFamilyTokens.pretendard, fontSize: fontSizeScale[14], fontWeight: fontWeightScale.medium, lineHeight: lineHeightScale[150], letterSpacing: letterSpacingScale.normal },
    delete: { fontFamily: fontFamilyTokens.pretendard, fontSize: fontSizeScale[14], fontWeight: fontWeightScale.medium, lineHeight: lineHeightScale[150], letterSpacing: letterSpacingScale.normal, textDecoration: "line-through" },
    underline: { fontFamily: fontFamilyTokens.pretendard, fontSize: fontSizeScale[14], fontWeight: fontWeightScale.medium, lineHeight: lineHeightScale[150], letterSpacing: letterSpacingScale.normal, textDecoration: "underline" },
    italicized: { fontFamily: fontFamilyTokens.pretendard, fontSize: fontSizeScale[14], fontWeight: fontWeightScale.regular, lineHeight: lineHeightScale[171], letterSpacing: letterSpacingScale.normal },
    smallBold: { fontFamily: fontFamilyTokens.pretendard, fontSize: fontSizeScale[13], fontWeight: fontWeightScale.bold, lineHeight: lineHeightScale[138], letterSpacing: letterSpacingScale.normal },
    smallSemiBold: { fontFamily: fontFamilyTokens.pretendard, fontSize: fontSizeScale[13], fontWeight: fontWeightScale.semibold, lineHeight: lineHeightScale[138], letterSpacing: letterSpacingScale.normal },
    small: { fontFamily: fontFamilyTokens.pretendard, fontSize: fontSizeScale[13], fontWeight: fontWeightScale.medium, lineHeight: lineHeightScale[138], letterSpacing: letterSpacingScale.normal },
    smallRegular: { fontFamily: fontFamilyTokens.pretendard, fontSize: fontSizeScale[13], fontWeight: fontWeightScale.regular, lineHeight: lineHeightScale[138], letterSpacing: letterSpacingScale.normal },
    medium12: { fontFamily: fontFamilyTokens.pretendard, fontSize: fontSizeScale[12], fontWeight: fontWeightScale.medium, lineHeight: lineHeightScale[150], letterSpacing: letterSpacingScale.normal }
  },
  input: {
    lg: { fontFamily: fontFamilyTokens.pretendard, fontSize: fontSizeScale[16], fontWeight: fontWeightScale.medium, lineHeight: lineHeightScale.normal, letterSpacing: letterSpacingScale.normal },
    md: { fontFamily: fontFamilyTokens.pretendard, fontSize: fontSizeScale[14], fontWeight: fontWeightScale.medium, lineHeight: lineHeightScale.normal, letterSpacing: letterSpacingScale.normal },
    sm: { fontFamily: fontFamilyTokens.pretendard, fontSize: fontSizeScale[12], fontWeight: fontWeightScale.medium, lineHeight: lineHeightScale.normal, letterSpacing: letterSpacingScale.normal }
  },
  placeholder: {
    lg: { fontFamily: fontFamilyTokens.pretendard, fontSize: fontSizeScale[16], fontWeight: fontWeightScale.medium, lineHeight: lineHeightScale.normal, letterSpacing: letterSpacingScale.normal },
    md: { fontFamily: fontFamilyTokens.pretendard, fontSize: fontSizeScale[14], fontWeight: fontWeightScale.medium, lineHeight: lineHeightScale.normal, letterSpacing: letterSpacingScale.normal },
    sm: { fontFamily: fontFamilyTokens.pretendard, fontSize: fontSizeScale[12], fontWeight: fontWeightScale.medium, lineHeight: lineHeightScale.normal, letterSpacing: letterSpacingScale.normal }
  },
  label: {
    lg: { fontFamily: fontFamilyTokens.pretendard, fontSize: fontSizeScale[16], fontWeight: fontWeightScale.semibold, lineHeight: lineHeightScale.normal, letterSpacing: letterSpacingScale.normal },
    md: { fontFamily: fontFamilyTokens.pretendard, fontSize: fontSizeScale[13], fontWeight: fontWeightScale.semibold, lineHeight: lineHeightScale.normal, letterSpacing: letterSpacingScale.normal },
    sm: { fontFamily: fontFamilyTokens.pretendard, fontSize: fontSizeScale[11], fontWeight: fontWeightScale.semibold, lineHeight: lineHeightScale.normal, letterSpacing: letterSpacingScale.normal }
  },
  button: {
    lg: { fontFamily: fontFamilyTokens.pretendard, fontSize: fontSizeScale[16], fontWeight: fontWeightScale.medium, lineHeight: lineHeightScale.normal, letterSpacing: letterSpacingScale.normal },
    lgSemiBold: { fontFamily: fontFamilyTokens.pretendard, fontSize: fontSizeScale[16], fontWeight: fontWeightScale.semibold, lineHeight: lineHeightScale.normal, letterSpacing: letterSpacingScale.normal },
    md: { fontFamily: fontFamilyTokens.pretendard, fontSize: fontSizeScale[14], fontWeight: fontWeightScale.medium, lineHeight: lineHeightScale.normal, letterSpacing: letterSpacingScale.normal },
    mdSemiBold: { fontFamily: fontFamilyTokens.pretendard, fontSize: fontSizeScale[14], fontWeight: fontWeightScale.semibold, lineHeight: lineHeightScale.normal, letterSpacing: letterSpacingScale.normal },
    sm: { fontFamily: fontFamilyTokens.pretendard, fontSize: fontSizeScale[12], fontWeight: fontWeightScale.medium, lineHeight: lineHeightScale.normal, letterSpacing: letterSpacingScale.normal },
    smSemiBold: { fontFamily: fontFamilyTokens.pretendard, fontSize: fontSizeScale[12], fontWeight: fontWeightScale.semibold, lineHeight: lineHeightScale.normal, letterSpacing: letterSpacingScale.normal }
  },
  menu: {
    active: { fontFamily: fontFamilyTokens.pretendard, fontSize: fontSizeScale[15], fontWeight: fontWeightScale.semibold, lineHeight: lineHeightScale[160], letterSpacing: letterSpacingScale.normal },
    default: { fontFamily: fontFamilyTokens.pretendard, fontSize: fontSizeScale[15], fontWeight: fontWeightScale.medium, lineHeight: lineHeightScale[160], letterSpacing: letterSpacingScale.normal }
  },
  table: {
    header: { fontFamily: fontFamilyTokens.pretendard, fontSize: fontSizeScale[13], fontWeight: fontWeightScale.bold, lineHeight: lineHeightScale.normal, letterSpacing: letterSpacingScale.plus1 }
  },
  viewer: {
    title: { fontFamily: fontFamilyTokens.malgunGothic, fontSize: fontSizeScale[25], fontWeight: fontWeightScale.bold, lineHeight: lineHeightScale[140], letterSpacing: letterSpacingScale.normal },
    subTitle: { fontFamily: fontFamilyTokens.malgunGothic, fontSize: fontSizeScale[20], fontWeight: fontWeightScale.bold, lineHeight: lineHeightScale[140], letterSpacing: letterSpacingScale.normal },
    label: { fontFamily: fontFamilyTokens.malgunGothic, fontSize: fontSizeScale[13], fontWeight: fontWeightScale.bold, lineHeight: lineHeightScale[185], letterSpacing: letterSpacingScale.normal },
    body: { fontFamily: fontFamilyTokens.malgunGothic, fontSize: fontSizeScale[13], fontWeight: fontWeightScale.regular, lineHeight: lineHeightScale[185], letterSpacing: letterSpacingScale.normal },
    bodyBold: { fontFamily: fontFamilyTokens.malgunGothic, fontSize: fontSizeScale[13], fontWeight: fontWeightScale.bold, lineHeight: lineHeightScale[185], letterSpacing: letterSpacingScale.normal },
    boldUnderline: { fontFamily: fontFamilyTokens.malgunGothic, fontSize: fontSizeScale[13], fontWeight: fontWeightScale.bold, lineHeight: lineHeightScale[185], letterSpacing: letterSpacingScale.normal, textDecoration: "underline" },
    body2: { fontFamily: fontFamilyTokens.malgunGothic, fontSize: fontSizeScale[11], fontWeight: fontWeightScale.regular, lineHeight: lineHeightScale[180], letterSpacing: letterSpacingScale.normal },
    body2Bold: { fontFamily: fontFamilyTokens.malgunGothic, fontSize: fontSizeScale[11], fontWeight: fontWeightScale.bold, lineHeight: lineHeightScale[180], letterSpacing: letterSpacingScale.normal },
    labelSmall: { fontFamily: fontFamilyTokens.malgunGothic, fontSize: fontSizeScale[9], fontWeight: fontWeightScale.bold, lineHeight: lineHeightScale[156], letterSpacing: letterSpacingScale.normal },
    bodySmall: { fontFamily: fontFamilyTokens.malgunGothic, fontSize: fontSizeScale[9], fontWeight: fontWeightScale.regular, lineHeight: lineHeightScale[156], letterSpacing: letterSpacingScale.normal },
    bodySmallBold: { fontFamily: fontFamilyTokens.malgunGothic, fontSize: fontSizeScale[9], fontWeight: fontWeightScale.bold, lineHeight: lineHeightScale[156], letterSpacing: letterSpacingScale.normal },
    labelDescription: { fontFamily: fontFamilyTokens.malgunGothic, fontSize: fontSizeScale[8], fontWeight: fontWeightScale.bold, lineHeight: lineHeightScale[150], letterSpacing: letterSpacingScale.normal },
    bodyDescription: { fontFamily: fontFamilyTokens.malgunGothic, fontSize: fontSizeScale[8], fontWeight: fontWeightScale.regular, lineHeight: lineHeightScale[150], letterSpacing: letterSpacingScale.normal }
  },
  compare: {
    paragraph: { fontFamily: fontFamilyTokens.pretendard, fontSize: fontSizeScale[13], fontWeight: fontWeightScale.regular, lineHeight: lineHeightScale[185], letterSpacing: letterSpacingScale.normal },
    paragraphUnderline: { fontFamily: fontFamilyTokens.pretendard, fontSize: fontSizeScale[13], fontWeight: fontWeightScale.medium, lineHeight: lineHeightScale[185], letterSpacing: letterSpacingScale.normal, textDecoration: "underline" },
    paragraphSemiBold: { fontFamily: fontFamilyTokens.pretendard, fontSize: fontSizeScale[13], fontWeight: fontWeightScale.semibold, lineHeight: lineHeightScale[185], letterSpacing: letterSpacingScale.normal },
    paragraphBold: { fontFamily: fontFamilyTokens.pretendard, fontSize: fontSizeScale[13], fontWeight: fontWeightScale.bold, lineHeight: lineHeightScale[185], letterSpacing: letterSpacingScale.normal }
  },
  mail: {
    heading: { fontFamily: fontFamilyTokens.malgunGothic, fontSize: fontSizeScale[30], fontWeight: fontWeightScale.regular, lineHeight: lineHeightScale[120], letterSpacing: letterSpacingScale.minus180 },
    headingBold: { fontFamily: fontFamilyTokens.malgunGothic, fontSize: fontSizeScale[30], fontWeight: fontWeightScale.bold, lineHeight: lineHeightScale[120], letterSpacing: letterSpacingScale.minus180 },
    paragraphLarge: { fontFamily: fontFamilyTokens.malgunGothic, fontSize: fontSizeScale[16], fontWeight: fontWeightScale.regular, lineHeight: lineHeightScale[175], letterSpacing: letterSpacingScale.minus64 },
    paragraphLargeBold: { fontFamily: fontFamilyTokens.malgunGothic, fontSize: fontSizeScale[16], fontWeight: fontWeightScale.bold, lineHeight: lineHeightScale[175], letterSpacing: letterSpacingScale.minus64 },
    paragraphMedium: { fontFamily: fontFamilyTokens.malgunGothic, fontSize: fontSizeScale[14], fontWeight: fontWeightScale.regular, lineHeight: lineHeightScale[143], letterSpacing: letterSpacingScale.minus28 },
    paragraphMediumBold: { fontFamily: fontFamilyTokens.malgunGothic, fontSize: fontSizeScale[14], fontWeight: fontWeightScale.bold, lineHeight: lineHeightScale[143], letterSpacing: letterSpacingScale.minus28 },
    paragraphSmall: { fontFamily: fontFamilyTokens.malgunGothic, fontSize: fontSizeScale[12], fontWeight: fontWeightScale.regular, lineHeight: lineHeightScale[133], letterSpacing: letterSpacingScale.minus48 },
    paragraphSmallBold: { fontFamily: fontFamilyTokens.malgunGothic, fontSize: fontSizeScale[12], fontWeight: fontWeightScale.bold, lineHeight: lineHeightScale[133], letterSpacing: letterSpacingScale.minus48 }
  }
} as const;

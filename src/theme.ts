import { createTheme } from "@mui/material/styles";

const fontSizes = {
  xs: 12,
  sm: 14,
  base: 15,
  md: 16,
  lg: 18,
  xl: 20,
};

const fontWeights = {
  regular: 400,
  medium: 500,
  bold: 700,
};

const colors = {
  textPrimary: "#23272F",
  textSecondary: "#7A7A7A",
  textTertiary: "#838281",
  textDark: "#0c0a09",
  border: "#ECECEC",
  borderLight: "#E8E6E5",
  background: "#FAFAF9",
  backgroundLight: "#F9F9F8",
  backgroundBadgePrimary: "#ffecd2",
  backgroundBadgeVerified: "#e8fdc6",
  backgroundBadgeDefault: "#f5f5f4",
  badgePrimary: "#fd4900",
  badgeVerified: "#4ea500",
  badgeDefault: "#58534d",
  badgePrimaryBorder: "#ffb084",
  badgeVerifiedBorder: "#b1da7c",
  badgeDefaultBorder: "#b8b6b3",
  error: "#F44F1A",
};

const radii = {
  xs: 2,
  sm: 3,
  md: 4,
  lg: 12,
  full: 999,
};

const theme = createTheme({
  typography: {
    fontFamily: `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica,
        Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji"`,
    fontSize: fontSizes.base,
    fontWeightRegular: fontWeights.regular,
    fontWeightMedium: fontWeights.medium,
    fontWeightBold: fontWeights.bold,
  },
  palette: {
    text: {
      primary: colors.textPrimary,
      secondary: colors.textSecondary,
      disabled: colors.textTertiary,
    },
    background: {
      default: colors.background,
      paper: colors.backgroundLight,
    },
    error: {
      main: colors.error,
    },
    custom: {
      border: colors.border,
      borderLight: colors.borderLight,
      badgePrimary: colors.badgePrimary,
      badgeVerified: colors.badgeVerified,
      badgeDefault: colors.badgeDefault,
      badgePrimaryBorder: colors.badgePrimaryBorder,
      badgeVerifiedBorder: colors.badgeVerifiedBorder,
      badgeDefaultBorder: colors.badgeDefaultBorder,
      backgroundBadgePrimary: colors.backgroundBadgePrimary,
      backgroundBadgeVerified: colors.backgroundBadgeVerified,
      backgroundBadgeDefault: colors.backgroundBadgeDefault,
      textDark: colors.textDark,
    },
  },
  shape: {
    borderRadius: radii.md,
  },
});

export default theme;

// theme.d.ts
import "@mui/material/styles";

declare module "@mui/material/styles" {
  interface Palette {
    custom: {
      border: string;
      borderLight: string;
      badgePrimary: string;
      badgeVerified: string;
      badgeDefault: string;
      badgePrimaryBorder: string;
      badgeVerifiedBorder: string;
      badgeDefaultBorder: string;
      backgroundBadgePrimary: string;
      backgroundBadgeVerified: string;
      backgroundBadgeDefault: string;
      textDark: string;
    };
  }
  interface PaletteOptions {
    custom?: {
      border: string;
      borderLight: string;
      badgePrimary: string;
      badgeVerified: string;
      badgeDefault: string;
      badgePrimaryBorder: string;
      badgeVerifiedBorder: string;
      badgeDefaultBorder: string;
      backgroundBadgePrimary: string;
      backgroundBadgeVerified: string;
      backgroundBadgeDefault: string;
      textDark: string;
    };
  }
}

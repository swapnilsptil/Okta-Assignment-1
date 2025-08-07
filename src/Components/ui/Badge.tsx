import { Chip } from "@mui/material";
import type { BadgeProps } from "../types/ui-types";

const badgeStyles = {
  primary: {
    bgcolor: "#ffecd2",
    color: "#fd4900",
    borderColor: "#ffb084",
  },
  verified: {
    bgcolor: "#e8fdc6",
    color: "#4ea500",
    borderColor: "#b1da7c",
  },
  default: {
    bgcolor: "#f5f5f4",
    color: "#58534d",
    borderColor: "#b8b6b3",
  },
};

const Badge = ({
  label,
  color,
  id,
  ariaLabel,
}: BadgeProps & {
  color?: keyof typeof badgeStyles;
  id?: string;
  ariaLabel?: string;
}) => {
  const styles =
    color && badgeStyles[color] ? badgeStyles[color] : badgeStyles.default;
  return (
    <Chip
      label={label}
      size="small"
      sx={{
        ...styles,
        border: "1px solid",
        fontWeight: 500,
        fontSize: 12,
        height: 26,
        borderRadius: 999,
        ml: 1,
        letterSpacing: 0.1,
        boxShadow: "none",
      }}
      role="status"
      aria-label={ariaLabel || label}
      id={id}
      tabIndex={0}
    />
  );
};

export default Badge;

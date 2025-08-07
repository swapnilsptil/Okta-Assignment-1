import { Typography } from "@mui/material";
import theme from "../../theme";
import type { SettingLabelProps } from "./interface";

const SettingLabel: React.FC<SettingLabelProps> = ({ label, id, htmlFor }) => (
  <Typography
    id={id}
    component="label"
    htmlFor={htmlFor}
    sx={{
      fontSize: 16,
      color: theme.palette.text.primary,
      display: "block",
      fontWeight: 500,
      cursor: htmlFor ? "pointer" : "default",
    }}
  >
    {label}
  </Typography>
);

export default SettingLabel;

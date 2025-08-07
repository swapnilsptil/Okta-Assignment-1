import { Typography } from "@mui/material";
import theme from "../../theme";

const SettingDescription: React.FC<{ description: string; id: string }> = ({
  description,
  id,
}) => (
  <Typography
    id={id}
    variant="body2"
    sx={{
      color: theme.palette.text.secondary,
      fontSize: 14,
      mt: 0.5,
    }}
    component="p"
    aria-live="polite"
  >
    {description}
  </Typography>
);

export default SettingDescription;

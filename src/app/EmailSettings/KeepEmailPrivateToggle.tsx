import { Box, Typography } from "@mui/material";
import ToggleSwitch from "../../Components/ui/ToggleSwitch";
import theme from "../../theme";
import type { KeepEmailPrivateToggleProps } from "./interface";

const KeepEmailPrivateToggle = ({
  privateEmails,
  setPrivateEmails,
  id,
}: KeepEmailPrivateToggleProps) => {
  const toggleId = "keep-email-private-toggle";

  return (
    <Box
      id={id}
      className="flex items-center justify-between px-8 py-5 border-b last:border-b-0 bg-white"
      sx={{
        borderColor: theme.palette.custom.border,
        p: theme.spacing(2, 1),
      }}
      role="group"
      aria-labelledby="keep-email-private-label"
      aria-describedby="keep-email-private-desc"
    >
      <Box>
        <Typography
          id="keep-email-private-label"
          sx={{
            fontSize: 16,
            color: theme.palette.text.primary,
          }}
          component="label"
          htmlFor={toggleId}
        >
          Keep my email addresses private
        </Typography>
        <Typography
          id="keep-email-private-desc"
          variant="body2"
          sx={{
            color: theme.palette.text.secondary,
            fontSize: 14,
            mt: 0.5,
          }}
        >
          We'll remove your public profile email when performing web-based
          operations and sending email on your behalf.
        </Typography>
      </Box>
      <ToggleSwitch
        id={toggleId}
        checked={privateEmails}
        onChange={(e) => setPrivateEmails(e.target.checked)}
        name="keepEmailPrivate"
        label="Keep my email private"
      />
    </Box>
  );
};

export default KeepEmailPrivateToggle;

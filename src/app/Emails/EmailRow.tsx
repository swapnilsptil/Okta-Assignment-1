import { MoreHoriz } from "@mui/icons-material";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import ManageAccountsIcon from "@mui/icons-material/ManageAccounts";
import {
  Box,
  IconButton,
  Menu,
  MenuItem,
  Typography,
  useTheme,
} from "@mui/material";
import React from "react";
import Badge from "../../Components/ui/Badge";
import type { EmailRowProps } from "./interface";

const EmailRow: React.FC<EmailRowProps> = ({
  email,
  primary,
  verified,
  unverified,
  description,
  onManage,
  onRemove,
}) => {
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const theme = useTheme();
  return (
    <Box
      className={
        "flex items-center justify-between px-8 py-5 border-b last:border-b-0 bg-white"
      }
      sx={{
        borderColor: theme.palette?.custom?.border,
        p: theme.spacing(1, 0),
      }}
    >
      <Box>
        <Box className="flex items-center gap-2">
          <Typography
            variant="body1"
            className="mr-2"
            sx={{
              fontSize: 16,
              color:
                theme.palette?.custom?.textDark || theme.palette.text.primary,
            }}
          >
            {email}
          </Typography>
          {primary && <Badge label="PRIMARY" color="primary" />}
          {verified && <Badge label="VERIFIED" color="verified" />}
          {unverified && <Badge label="UNVERIFIED" color="default" />}
        </Box>
        {description && (
          <Typography
            variant="body2"
            sx={{ color: theme.palette.text.disabled, mt: 1 }}
          >
            {description}
          </Typography>
        )}
      </Box>
      <Box>
        <IconButton
          aria-label="Open email actions menu"
          aria-controls={open ? "email-row-menu" : undefined}
          aria-haspopup="true"
          aria-expanded={open ? "true" : undefined}
          onClick={(e) => setAnchorEl(e.currentTarget)}
        >
          <MoreHoriz />
        </IconButton>
        <Menu
          id="email-row-menu"
          anchorEl={anchorEl}
          open={open}
          onClose={() => setAnchorEl(null)}
          PaperProps={{
            sx: {
              borderRadius: 3,
              minWidth: 140,
              boxShadow: "0 4px 24px 0 rgba(0,0,0,0.08)",
            },
          }}
        >
          <MenuItem
            sx={{ fontSize: 15, py: 1.2 }}
            onClick={() => {
              if (onManage) onManage(email);
              setAnchorEl(null);
            }}
          >
            <ManageAccountsIcon fontSize="small" sx={{ mr: 1 }} /> Manage
          </MenuItem>
          <MenuItem
            sx={{
              fontSize: 15,
              py: 1.2,
              color: theme.palette.error.main,
              fontWeight: 500,
            }}
            onClick={() => {
              if (onRemove) onRemove(email);
              setAnchorEl(null);
            }}
          >
            <DeleteOutlineIcon
              fontSize="small"
              sx={{ mr: 1, color: theme.palette.error.main }}
            />
            Remove
          </MenuItem>
        </Menu>
      </Box>
    </Box>
  );
};

export default EmailRow;

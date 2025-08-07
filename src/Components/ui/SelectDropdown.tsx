import CheckIcon from "@mui/icons-material/Check";
import {
  FormControl,
  InputLabel,
  ListItemIcon,
  MenuItem,
  Select,
} from "@mui/material";
import theme from "../../theme";
import type { SelectDropdownProps } from "../types/ui-types";

const SelectDropdown = ({
  value,
  setPrimary,
  EmailData,
}: SelectDropdownProps) => {
  const labelId = "email-select-label";
  const selectId = "email-select";

  return (
    <FormControl size="small" fullWidth variant="outlined">
      <InputLabel id={labelId}>Primary Email</InputLabel>
      <Select
        labelId={labelId}
        id={selectId}
        value={value}
        onChange={(e) => setPrimary(e.target.value as string)}
        label="Primary Email"
        MenuProps={{
          PaperProps: {
            sx: {
              borderRadius: 2,
              mt: 1,
            },
          },
        }}
        renderValue={(selected) => selected}
        sx={{
          fontSize: 16,
          fontWeight: 400,
          bgcolor: theme.palette.common.white,
          borderRadius: "12px",
          border: "1px solid #F5F5F4",
          boxShadow: "0 1px 3px rgba(0, 0, 0, 0.15)",
          px: 0.5,
          height: theme.spacing(5),
          pr: 4,
          "& .MuiOutlinedInput-notchedOutline": {
            border: "none",
          },
          "&:hover .MuiOutlinedInput-notchedOutline": {
            border: "none",
          },
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            border: "none",
          },
        }}
        inputProps={{
          "aria-label": "Select primary email",
        }}
      >
        {EmailData.map((e) => (
          <MenuItem
            value={e.email}
            key={e.email}
            sx={{
              fontSize: 15,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 1,
            }}
            aria-selected={value === e.email}
            aria-label={e.email}
          >
            <span>{e.email}</span>
            {value === e.email && (
              <ListItemIcon sx={{ minWidth: 0, ml: 2 }}>
                <CheckIcon
                  fontSize="small"
                  color="primary"
                  aria-label="Selected"
                />
              </ListItemIcon>
            )}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
};

export default SelectDropdown;

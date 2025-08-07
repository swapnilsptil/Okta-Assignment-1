import { styled } from "@mui/material/styles";
import Switch from "@mui/material/Switch";
import type { ToggleSwitchProps } from "../types/ui-types";

const StyledSwitch = styled(Switch)(({ theme }) => ({
  width: 48,
  height: 28,
  padding: 0,
  display: "flex",
  "& .MuiSwitch-switchBase": {
    padding: 4,
    transitionDuration: "300ms",
    "&.Mui-checked": {
      transform: "translateX(20px)",
      color: theme.palette.common.white,
      "& + .MuiSwitch-track": {
        backgroundColor: theme.palette.text.primary,
        opacity: 1,
      },
    },
  },
  "& .MuiSwitch-thumb": {
    boxShadow: "0 2px 5px rgba(0, 0, 0, .2)",
    width: 20,
    height: 20,
    borderRadius: "50%",
    backgroundColor: theme.palette.common.white,
  },
  "& .MuiSwitch-track": {
    borderRadius: 14,
    backgroundColor: theme.palette.grey[200],
    opacity: 1,
    transition: theme.transitions.create(["background-color"], {
      duration: 500,
    }),
  },
}));

export default function ToggleSwitch({
  checked,
  onChange,
  id,
  name,
  label,
}: ToggleSwitchProps) {
  return (
    <div className="flex items-center">
      {label && (
        <label htmlFor={id} className="mr-2 text-sm font-medium">
          {label}
        </label>
      )}
      <StyledSwitch
        checked={checked}
        onChange={onChange}
        disableRipple
        inputProps={{
          "aria-checked": checked,
          "aria-label": label,
          id,
          name,
          role: "switch",
        }}
        id={id}
        name={name}
      />
    </div>
  );
}

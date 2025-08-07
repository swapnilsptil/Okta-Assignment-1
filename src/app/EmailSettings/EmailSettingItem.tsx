import { Box } from "@mui/material";
import clsx from "clsx";
import SelectDropdown from "../../Components/ui/SelectDropdown";
import theme from "../../theme";
import SettingDescription from "./SettingDescription";
import SettingLabel from "./SettingLabel";
import type { EmailSettingProps } from "./interface";

const EmailSettingItem: React.FC<EmailSettingProps> = ({
  label,
  description,
  selectedEmail,
  setSelectedEmail,
  EmailData,
  maxWidth = 280,
  id,
  ariaLabelledby,
  ariaDescribedby,
}) => {
  const labelId = ariaLabelledby || `${id}-label`;
  const descId = ariaDescribedby || `${id}-desc`;

  return (
    <Box
      id={id}
      role="group"
      aria-labelledby={labelId}
      aria-describedby={descId}
      className={clsx(
        "flex items-center md:items-center justify-between px-4 md:px-8 py-5 border-b last:border-b-0 bg-white"
      )}
      sx={{
        borderColor: theme.palette.custom.border,
        p: { xs: 1, md: theme.spacing(2, 1) },
        flexDirection: { xs: "column", md: "row" },
      }}
    >
      <Box
        flex={3}
        pr={{ xs: 0, md: 5 }}
        className="w-full md:w-auto mb-4 md:mb-0"
      >
        <SettingLabel label={label} id={labelId} />
        <SettingDescription description={description} id={descId} />
      </Box>
      <Box flex={2} sx={{ maxWidth }} className="w-full md:w-auto">
        <SelectDropdown
          value={selectedEmail}
          setPrimary={setSelectedEmail}
          EmailData={EmailData}
        />
      </Box>
    </Box>
  );
};

export default EmailSettingItem;

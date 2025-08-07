import { Box, Paper } from "@mui/material";
import { useState } from "react";
import Heading from "../../Components/ui/Heading";
import theme from "../../theme";
import EmailSettingItem from "./EmailSettingItem";
import type { EmailSettingsProps } from "./interface";
import KeepEmailPrivateToggle from "./KeepEmailPrivateToggle";

const EmailSettings = ({ EmailData }: EmailSettingsProps) => {
  const [primary, setPrimary] = useState(EmailData[0].email);
  const [backup, setBackup] = useState("Allow all verified emails");
  const [privateEmails, setPrivateEmails] = useState(false);

  return (
    <>
      <Heading
        title="Email settings"
        subTitle="Configure how emails are used in relation to your account."
        // Ensure Heading uses semantic <h1> and <p> tags internally
      />

      <Paper
        elevation={0}
        className="rounded-2xl overflow-hidden p-4"
        sx={{
          boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.1)",
          borderRadius: 4,
          background: theme.palette.background.default,
          border: `1px solid ${theme.palette.custom.borderLight}`,
          mb: 4,
          p: theme.spacing(1, 3),
        }}
        component="section"
        aria-labelledby="email-settings-heading"
        role="region"
      >
        <Box
          className="divide-y"
          sx={{
            borderColor: theme.palette.custom.border,
            p: theme.spacing(1, 0),
          }}
        >
          <EmailSettingItem
            label="Primary email address"
            description="Your primary email address will be used for account-related notifications and can also be used for password resets."
            selectedEmail={primary}
            setSelectedEmail={setPrimary}
            EmailData={EmailData}
            id="primary-email-setting"
            aria-labelledby="primary-email-label"
            aria-describedby="primary-email-desc"
          />

          <EmailSettingItem
            label="Backup email address"
            description="Your backup email address will be used as an additional destination for security-relevant account notifications and can also be used for password resets."
            selectedEmail={backup}
            setSelectedEmail={setBackup}
            EmailData={EmailData}
            id="backup-email-setting"
            aria-labelledby="backup-email-label"
            aria-describedby="backup-email-desc"
          />

          <KeepEmailPrivateToggle
            privateEmails={privateEmails}
            setPrivateEmails={setPrivateEmails}
            id="keep-email-private-toggle"
            aria-labelledby="keep-email-private-label"
            aria-describedby="keep-email-private-desc"
          />
        </Box>
      </Paper>
    </>
  );
};

export default EmailSettings;

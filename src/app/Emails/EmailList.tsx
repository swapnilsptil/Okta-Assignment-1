import { Paper, useTheme } from "@mui/material";
import EmailRow from "./EmailRow";
import type { EmailInterface } from "./interface";

const EmailList: React.FC<{ emails: EmailInterface[] }> = ({ emails }) => {
  const theme = useTheme();

  return (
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
      aria-label="Email addresses list"
      tabIndex={-1}
    >
      {emails.map((emailItem: EmailInterface) => (
        <EmailRow key={emailItem.email} {...emailItem} />
      ))}
    </Paper>
  );
};

export default EmailList;

import type { EmailInterface } from "../Emails/interface";

export interface EmailSettingsProps {
  EmailData: EmailInterface[];
}

export interface KeepEmailPrivateToggleProps {
  privateEmails: boolean;
  setPrivateEmails: (value: boolean) => void;
  id?: string;
}

export interface EmailSettingProps {
  label: string;
  description: string;
  selectedEmail: string;
  setSelectedEmail: (value: string) => void;
  EmailData: EmailInterface[];
  id?: string;
  ariaLabelledby?: string;
  ariaDescribedby?: string;
  maxWidth?: number;
}

export interface SettingLabelProps {
  label: string;
  id?: string;
  htmlFor?: string;
}

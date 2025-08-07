import type { EmailInterface } from "../../app/Emails/interface";

export interface ToggleSwitchProps {
  checked: boolean;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  id?: string;
  name?: string;
  label?: string;
}

export interface SelectDropdownProps {
  value: string;
  setPrimary: (email: string) => void;
  EmailData: EmailInterface[];
}

export interface HeadingProps {
  title: string;
  subTitle?: string;
}

export interface BadgeProps {
  label: string;
  color: string;
}

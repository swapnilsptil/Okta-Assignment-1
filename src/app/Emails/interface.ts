export interface EmailsProps {
  Emails: EmailInterface[];
}

export interface EmailInterface {
  email: string;
  primary: boolean;
  verified: boolean;
  unverified: boolean;
  description?: string;
}

export interface EmailRowProps extends EmailInterface {
  onManage?: (email: string) => void;
  onRemove?: (email: string) => void;
}

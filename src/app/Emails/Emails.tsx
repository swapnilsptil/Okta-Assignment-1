import Heading from "../../Components/ui/Heading";
import EmailList from "./EmailList";
import type { EmailsProps } from "./interface";

const Emails = ({ Emails }: EmailsProps) => {
  return (
    <section aria-labelledby="emails-heading">
      <Heading
        title="Emails"
        subTitle="Emails you can use to sign in to your account."
      />
      <EmailList emails={Emails} />
    </section>
  );
};

export default Emails;

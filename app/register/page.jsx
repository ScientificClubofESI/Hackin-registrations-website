import RegistrationForm from "@/components/registration-form/page";
import RegistrationsClosed from "@/components/registrations-closed/page";
import { REGISTRATIONS_CLOSED } from "@/lib/registration-status";

export default function RegisterPage() {
  if (REGISTRATIONS_CLOSED) {
    return <RegistrationsClosed />;
  }

  return <RegistrationForm />;
}
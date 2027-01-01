import { SignupForm } from "@/design-system";
import { subscribe, type SignupSource } from "@/lib/subscribe";

/** The signup form, wired to the sheet. `source` says which form it was. */
export default function NewsletterForm({ source, size }: { source: SignupSource; size?: "md" | "lg" }) {
  return <SignupForm size={size} onSubmit={subscribe(source)} />;
}

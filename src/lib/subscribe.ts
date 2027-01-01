/** Where a form sits. Saved in the signup sheet's "Form" column so signups can be told apart. */
export type SignupSource = "hero" | "home-newsletter" | "footer" | "post" | "newsletter";

/**
 * Every signup form posts to /api/subscribe (api/subscribe.ts), which saves
 * the email to the Google signup sheet server-side. The browser never learns
 * where signups are stored. Throws { code: "invalid" } for a bad address and
 * a plain error for anything else, which is what the design system's
 * SignupForm expects. `company` is the trap field real people never see.
 */
export const subscribe =
  (source: SignupSource) =>
  async (email: string, { company = "" }: { company?: string } = {}) => {
    const res = await fetch("/api/subscribe", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, source, company }),
    });
    if (res.status === 400) throw Object.assign(new Error("invalid email"), { code: "invalid" });
    if (!res.ok) throw new Error(`signup failed: ${res.status}`);
  };

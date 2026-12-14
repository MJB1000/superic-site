/**
 * POST /api/subscribe — the single signup transport behind every form on the
 * site (hero, training waitlist, community, footer, posts, /newsletter).
 * Forms send { email, source }; this function validates them and appends a row
 * to the owner's Google Sheet through a Google Apps Script web app
 * (google-apps-script/signups.gs). The sheet's web-app URL stays server-side,
 * so the browser never learns where signups are stored.
 *
 * Runs as a Vercel Function (Web API signature). `bun run dev` serves the same
 * handler through a Vite middleware (see vite.config.ts).
 *
 * Env:
 *   SIGNUP_SHEET_URL  required — the Apps Script web-app URL
 *                     (https://script.google.com/macros/s/…/exec). Treat it like
 *                     a password: anyone holding it can add rows. Never commit it.
 *
 * Kept in one file on purpose: Vercel compiles each function file on its own,
 * and extensionless relative imports break under "type": "module".
 */

/** Environment variables (see the list above); compatible with process.env. */
export type SubscribeEnv = Record<string, string | undefined>;

/** Apps Script can take a few seconds on a cold start. */
const UPSTREAM_TIMEOUT_MS = 10_000;
const SHEET_URL_PREFIX = "https://script.google.com/macros/s/";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SOURCE_RE = /^[a-z0-9-]{1,32}$/;

function json(status: number, body: Record<string, unknown>, headers: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store", ...headers },
  });
}

/** Normalises and validates an email; returns null when it isn't usable. */
export function normaliseEmail(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const email = value.trim().toLowerCase();
  if (email.length > 254 || !EMAIL_RE.test(email)) return null;
  return email;
}

/** Form label → the sheet's "Form" column. Anything unexpected collapses to "website". */
export function normaliseSource(value: unknown): string {
  return typeof value === "string" && SOURCE_RE.test(value) ? value : "website";
}

export async function handleSubscribe(
  request: Request,
  env: SubscribeEnv,
  fetchImpl: typeof fetch = fetch,
): Promise<Response> {
  if (request.method !== "POST") {
    return json(405, { error: "method_not_allowed" }, { allow: "POST" });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json(400, { error: "invalid_json" });
  }
  if (typeof body !== "object" || body === null) {
    return json(400, { error: "invalid_json" });
  }
  const fields = body as Record<string, unknown>;

  // Honeypot: a visually hidden field people never fill in. Bots that do get a
  // fake success so they don't retry, and nothing is written to the sheet.
  if (typeof fields.company === "string" && fields.company.trim() !== "") {
    return json(200, { ok: true });
  }

  const email = normaliseEmail(fields.email);
  if (!email) return json(400, { error: "invalid_email" });

  const sheetUrl = env.SIGNUP_SHEET_URL?.trim();
  if (!sheetUrl) {
    console.error("[subscribe] SIGNUP_SHEET_URL is not set — signups cannot be saved.");
    return json(503, { error: "not_configured" });
  }
  if (!sheetUrl.startsWith(SHEET_URL_PREFIX)) {
    // Most likely the editor or spreadsheet link was pasted instead of the
    // web-app URL from Deploy → Manage deployments.
    console.error(`[subscribe] SIGNUP_SHEET_URL must start with ${SHEET_URL_PREFIX} — check the deployment URL.`);
    return json(503, { error: "not_configured" });
  }

  try {
    // Apps Script answers a POST with a redirect to the script's output;
    // fetch follows it (as a GET), which is how web apps are meant to be called.
    const upstream = await fetchImpl(sheetUrl, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ email, source: normaliseSource(fields.source) }),
      redirect: "follow",
      signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
    });

    const text = await upstream.text().catch(() => "");
    let reply: unknown;
    try {
      reply = JSON.parse(text);
    } catch {
      reply = null;
    }

    if (upstream.ok && typeof reply === "object" && reply !== null && (reply as { ok?: unknown }).ok === true) {
      return json(200, { ok: true });
    }

    // An HTML reply usually means the deployment's "Who has access" isn't
    // "Anyone" (Google shows a sign-in page). Log for us; never forward it.
    console.error(`[subscribe] Signup sheet responded ${upstream.status}: ${text.slice(0, 300)}`);
    return json(502, { error: "upstream_error" });
  } catch (error) {
    console.error("[subscribe] Signup sheet request failed:", error);
    return json(502, { error: "upstream_unreachable" });
  }
}

export function POST(request: Request): Promise<Response> {
  return handleSubscribe(request, process.env);
}

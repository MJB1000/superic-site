// @vitest-environment node
import { describe, expect, it, vi } from "vitest";
import { handleSubscribe, normaliseEmail, normaliseSource } from "./subscribe";

const SHEET_URL = "https://script.google.com/macros/s/TEST_DEPLOYMENT/exec";
const ENV = { SIGNUP_SHEET_URL: SHEET_URL };

function post(body: unknown): Request {
  return new Request("http://localhost/api/subscribe", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}

/** A fake Apps Script web app answering with `text`. */
function sheet(status: number, text = '{"ok":true}') {
  return vi.fn<typeof fetch>().mockResolvedValue(new Response(text, { status }));
}

function quietErrors() {
  return vi.spyOn(console, "error").mockImplementation(() => {});
}

describe("handleSubscribe", () => {
  it("appends a valid signup to the sheet", async () => {
    const fetchImpl = sheet(200);
    const res = await handleSubscribe(post({ email: "  Jo@Example.com ", source: "training" }), ENV, fetchImpl);

    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true });
    expect(fetchImpl).toHaveBeenCalledTimes(1);

    const [url, init] = fetchImpl.mock.calls[0];
    expect(url).toBe(SHEET_URL);
    expect(init?.method).toBe("POST");
    expect(init?.redirect).toBe("follow");
    expect(JSON.parse(init?.body as string)).toEqual({ email: "jo@example.com", source: "training" });
  });

  it("treats an already-listed email as success", async () => {
    const res = await handleSubscribe(post({ email: "a@b.co" }), ENV, sheet(200, '{"ok":true,"duplicate":true}'));
    expect(res.status).toBe(200);
  });

  it("sends an unknown source as 'website'", async () => {
    const fetchImpl = sheet(200);
    await handleSubscribe(post({ email: "a@b.co", source: "=HYPERLINK()" }), ENV, fetchImpl);
    expect(JSON.parse(fetchImpl.mock.calls[0][1]?.body as string).source).toBe("website");
  });

  it("rejects an invalid email without calling the sheet", async () => {
    const fetchImpl = sheet(200);
    const res = await handleSubscribe(post({ email: "not-an-email" }), ENV, fetchImpl);
    expect(res.status).toBe(400);
    expect(await res.json()).toEqual({ error: "invalid_email" });
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  it("rejects malformed JSON", async () => {
    const res = await handleSubscribe(post("{nope"), ENV, sheet(200));
    expect(res.status).toBe(400);
  });

  it("silently accepts honeypot submissions without calling the sheet", async () => {
    const fetchImpl = sheet(200);
    const res = await handleSubscribe(post({ email: "bot@spam.com", company: "Acme" }), ENV, fetchImpl);
    expect(res.status).toBe(200);
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  it("returns 503 when the sheet URL is missing", async () => {
    const spy = quietErrors();
    const fetchImpl = sheet(200);
    const res = await handleSubscribe(post({ email: "a@b.co" }), {}, fetchImpl);
    expect(res.status).toBe(503);
    expect(fetchImpl).not.toHaveBeenCalled();
    spy.mockRestore();
  });

  it("refuses a URL that isn't an Apps Script web app", async () => {
    const spy = quietErrors();
    const fetchImpl = sheet(200);
    const res = await handleSubscribe(
      post({ email: "a@b.co" }),
      { SIGNUP_SHEET_URL: "https://docs.google.com/spreadsheets/d/abc/edit" },
      fetchImpl,
    );
    expect(res.status).toBe(503);
    expect(fetchImpl).not.toHaveBeenCalled();
    expect(spy).toHaveBeenCalled();
    spy.mockRestore();
  });

  it("fails when Google answers with a sign-in page instead of JSON", async () => {
    const spy = quietErrors();
    const res = await handleSubscribe(post({ email: "a@b.co" }), ENV, sheet(200, "<html>Sign in</html>"));
    expect(res.status).toBe(502);
    expect(await res.json()).toEqual({ error: "upstream_error" });
    spy.mockRestore();
  });

  it("fails when the script reports an error, without leaking its details", async () => {
    const spy = quietErrors();
    const res = await handleSubscribe(
      post({ email: "a@b.co" }),
      ENV,
      sheet(200, '{"ok":false,"error":"secret detail"}'),
    );
    expect(res.status).toBe(502);
    expect(await res.text()).not.toContain("secret detail");
    expect(spy).toHaveBeenCalled();
    spy.mockRestore();
  });

  it("returns 502 when the sheet is unreachable", async () => {
    const spy = quietErrors();
    const fetchImpl = vi.fn<typeof fetch>().mockRejectedValue(new TypeError("network down"));
    const res = await handleSubscribe(post({ email: "a@b.co" }), ENV, fetchImpl);
    expect(res.status).toBe(502);
    expect(await res.json()).toEqual({ error: "upstream_unreachable" });
    spy.mockRestore();
  });

  it("only accepts POST", async () => {
    const res = await handleSubscribe(new Request("http://localhost/api/subscribe"), ENV, sheet(200));
    expect(res.status).toBe(405);
    expect(res.headers.get("allow")).toBe("POST");
  });
});

describe("normalisers", () => {
  it("normaliseEmail trims, lowercases and validates", () => {
    expect(normaliseEmail(" A@B.CO ")).toBe("a@b.co");
    expect(normaliseEmail("a@b")).toBeNull();
    expect(normaliseEmail(42)).toBeNull();
    expect(normaliseEmail(`${"x".repeat(250)}@b.co`)).toBeNull();
  });

  it("normaliseSource keeps safe slugs and drops anything else", () => {
    expect(normaliseSource("community")).toBe("community");
    expect(normaliseSource("<script>")).toBe("website");
    expect(normaliseSource(undefined)).toBe("website");
  });
});

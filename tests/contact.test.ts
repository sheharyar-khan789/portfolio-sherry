// Tests for the contact form validation and the /api/contact route.
// Run with: npm test   (no network access: Resend is replaced by a stub)
import { test, beforeEach } from "node:test";
import assert from "node:assert/strict";
import { normalize, summarize, validate } from "../lib/contact";
import { budgetRanges, projectTypes } from "../lib/data";
import { POST } from "../app/api/contact/route";

const valid = {
  name: "Ada Lovelace",
  email: "Ada@Example.com",
  company: "Analytical Engines Ltd",
  projectType: projectTypes[2],
  budget: budgetRanges[2],
  message: "We need a staff portal with role-based access and reporting.",
};

let ipCounter = 0;
function request(body: unknown, headers: Record<string, string> = {}) {
  ipCounter += 1;
  return new Request("http://localhost:3000/api/contact", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      host: "localhost:3000",
      origin: "http://localhost:3000",
      "x-forwarded-for": `10.0.0.${ipCounter}`,
      ...headers,
    },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}

type Sent = { url: string; init: RequestInit };
let sent: Sent[] = [];
let resendStatus = 200;
const realFetch = globalThis.fetch;

beforeEach(() => {
  sent = [];
  resendStatus = 200;
  delete process.env.RESEND_API_KEY;
  delete process.env.CONTACT_TO_EMAIL;
  delete process.env.CONTACT_FROM_EMAIL;
  globalThis.fetch = (async (url: string, init: RequestInit) => {
    sent.push({ url: String(url), init });
    return new Response(JSON.stringify({ id: "test" }), { status: resendStatus });
  }) as typeof fetch;
});

process.on("exit", () => {
  globalThis.fetch = realFetch;
});

const configure = () => {
  process.env.RESEND_API_KEY = "re_test_key";
  process.env.CONTACT_TO_EMAIL = "owner@example.com";
};

test("validate accepts a complete inquiry and normalises the email", () => {
  const input = normalize(valid);
  assert.equal(input.email, "ada@example.com");
  assert.deepEqual(validate(input), {});
});

test("validate rejects missing and malformed fields", () => {
  const errors = validate(normalize({ name: "", email: "not-an-email", projectType: "Hacking", budget: "", message: "short" }));
  assert.ok(errors.name);
  assert.ok(errors.email);
  assert.ok(errors.projectType);
  assert.ok(errors.budget);
  assert.ok(errors.message);
});

test("summary omits an empty company line", () => {
  const text = summarize(normalize({ ...valid, company: "" }));
  assert.ok(!text.includes("Company:"));
  assert.ok(text.includes("Budget: " + valid.budget));
});

test("returns 503 not_configured and sends nothing when Resend is not set up", async () => {
  const res = await POST(request(valid));
  assert.equal(res.status, 503);
  assert.equal((await res.json()).error, "not_configured");
  assert.equal(sent.length, 0);
});

test("sends one email through Resend with reply-to set to the visitor", async () => {
  configure();
  const res = await POST(request(valid));
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { ok: true });
  assert.equal(sent.length, 1);
  assert.equal(sent[0].url, "https://api.resend.com/emails");
  const headers = sent[0].init.headers as Record<string, string>;
  assert.equal(headers.Authorization, "Bearer re_test_key");
  const payload = JSON.parse(String(sent[0].init.body));
  assert.deepEqual(payload.to, ["owner@example.com"]);
  assert.equal(payload.reply_to, "ada@example.com");
  assert.match(payload.subject, /Custom web application/);
  assert.match(payload.text, /role-based access/);
});

test("reports send_failed (502) when Resend rejects the request", async () => {
  configure();
  resendStatus = 401;
  const res = await POST(request(valid));
  assert.equal(res.status, 502);
  assert.equal((await res.json()).error, "send_failed");
});

test("returns field errors for invalid input without sending", async () => {
  configure();
  const res = await POST(request({ ...valid, email: "nope" }));
  assert.equal(res.status, 400);
  const data = await res.json();
  assert.equal(data.error, "validation");
  assert.ok(data.fields.email);
  assert.equal(sent.length, 0);
});

test("silently drops honeypot submissions", async () => {
  configure();
  const res = await POST(request({ ...valid, website: "http://spam.example" }));
  assert.equal(res.status, 200);
  assert.equal(sent.length, 0);
});

test("rejects cross-origin posts", async () => {
  configure();
  const res = await POST(request(valid, { origin: "https://evil.example" }));
  assert.equal(res.status, 403);
  assert.equal(sent.length, 0);
});

test("rejects malformed JSON", async () => {
  const res = await POST(request("{not json"));
  assert.equal(res.status, 400);
});

test("rate-limits repeated posts from one address", async () => {
  configure();
  const statuses: number[] = [];
  for (let i = 0; i < 7; i++) {
    const res = await POST(request(valid, { "x-forwarded-for": "192.0.2.50" }));
    statuses.push(res.status);
  }
  assert.deepEqual(statuses.slice(0, 5), [200, 200, 200, 200, 200]);
  assert.equal(statuses[5], 429);
});

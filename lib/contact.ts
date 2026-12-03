// Contact form validation, shared by the browser form and the /api/contact route.
import { budgetRanges, projectTypes } from "./data";

export type ContactInput = {
  name: string;
  email: string;
  company: string;
  projectType: string;
  budget: string;
  message: string;
};

export type ContactErrors = Partial<Record<keyof ContactInput, string>>;

export const LIMITS = {
  name: 100,
  email: 200,
  company: 150,
  messageMin: 20,
  message: 5000,
} as const;

const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[^\s@<>()[\]\\,;:"]{2,}$/;

export function normalize(raw: Record<string, unknown>): ContactInput {
  const str = (v: unknown) => (typeof v === "string" ? v : "").trim();
  return {
    name: str(raw.name),
    email: str(raw.email).toLowerCase(),
    company: str(raw.company),
    projectType: str(raw.projectType),
    budget: str(raw.budget),
    message: str(raw.message).replace(/\r\n/g, "\n"),
  };
}

export function validate(input: ContactInput): ContactErrors {
  const e: ContactErrors = {};
  if (!input.name) e.name = "Please enter your name.";
  else if (input.name.length > LIMITS.name) e.name = `Please keep this under ${LIMITS.name} characters.`;

  if (!input.email) e.email = "Please enter your email address.";
  else if (input.email.length > LIMITS.email || !EMAIL_RE.test(input.email)) e.email = "Please enter a valid email address.";

  if (input.company.length > LIMITS.company) e.company = `Please keep this under ${LIMITS.company} characters.`;

  if (!(projectTypes as readonly string[]).includes(input.projectType)) e.projectType = "Please choose a project type.";
  if (!(budgetRanges as readonly string[]).includes(input.budget)) e.budget = "Please choose a budget range.";

  if (input.message.length < LIMITS.messageMin)
    e.message = `Please describe the project in at least ${LIMITS.messageMin} characters.`;
  else if (input.message.length > LIMITS.message) e.message = `Please keep this under ${LIMITS.message} characters.`;

  return e;
}

/** Plain-text summary used for the email body and the mailto / WhatsApp fallbacks. */
export function summarize(input: ContactInput): string {
  const lines = [`Name: ${input.name}`, `Email: ${input.email}`];
  if (input.company) lines.push(`Company: ${input.company}`);
  lines.push(`Project type: ${input.projectType}`, `Budget: ${input.budget}`, "", input.message);
  return lines.join("\n");
}

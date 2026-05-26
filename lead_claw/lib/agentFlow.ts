export type Stage =
  | "WELCOME"
  | "COLLECT_CUSTOMER"
  | "COLLECT_PRODUCT"
  | "ACTIVITY_FEED"
  | "PAYMENT"
  | "LEADS"
  | "OUTREACH"
  | "SENDING"
  | "DONE";

export const STAGE = {
  WELCOME: "WELCOME",
  COLLECT_CUSTOMER: "COLLECT_CUSTOMER",
  COLLECT_PRODUCT: "COLLECT_PRODUCT",
  ACTIVITY_FEED: "ACTIVITY_FEED",
  PAYMENT: "PAYMENT",
  LEADS: "LEADS",
  OUTREACH: "OUTREACH",
  SENDING: "SENDING",
  DONE: "DONE",
} as const satisfies Record<string, Stage>;

export const WELCOME_MESSAGE = `Hi, I'm LeadClaw 🦞
I autonomously find your ideal customers, score them by conversion likelihood, and launch personalized cold email campaigns on your behalf.

Let's build your first campaign.

Who's your ideal customer? Give me the industry, role, and location.`;

export const ACTIVITY_STEPS = [
  "🔍 Scanning local business directories...",
  "📊 Analyzing online presence and engagement signals...",
  "🧠 Scoring leads by conversion likelihood...",
  "💳 Lead enrichment requires payment to unlock full results.",
] as const;

export const TIMING = {
  activityDelayMs: 1500,
  thinkingMs: 400,
  paymentProcessingMs: 2000,
  sendingMs: 2000,
  agentReplyMs: 450,
} as const;

export function parseLocation(customerInput: string): string {
  const inMatch = customerInput.match(/\bin\s+([A-Za-z\s,.'-]+)/i);
  if (inMatch?.[1]) return inMatch[1].trim().replace(/[.,]$/, "");

  const parts = customerInput.split(",").map((p) => p.trim());
  if (parts.length > 1) return parts[parts.length - 1];

  return "your target region";
}

export function parseIndustry(customerInput: string): string {
  const beforeIn = customerInput.split(/\bin\s+/i)[0]?.trim();
  if (beforeIn && beforeIn.length > 2) return beforeIn;
  return customerInput || "local businesses";
}

export function getScoreLevel(score: number): "High" | "Medium" | "Low" {
  if (score >= 85) return "High";
  if (score >= 60) return "Medium";
  return "Low";
}

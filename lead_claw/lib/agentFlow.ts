export type Stage =
  | "WELCOME"
  | "COLLECT_INDUSTRY"
  | "COLLECT_ROLE"
  | "COLLECT_LOCATION"
  | "COLLECT_AGENCY_PITCH"
  | "ACTIVITY_FEED"
  | "PAYMENT"
  | "LEADS"
  | "OUTREACH"
  | "SENDING"
  | "DONE";

export const STAGE = {
  WELCOME: "WELCOME",
  COLLECT_INDUSTRY: "COLLECT_INDUSTRY",
  COLLECT_ROLE: "COLLECT_ROLE",
  COLLECT_LOCATION: "COLLECT_LOCATION",
  COLLECT_AGENCY_PITCH: "COLLECT_AGENCY_PITCH",
  ACTIVITY_FEED: "ACTIVITY_FEED",
  PAYMENT: "PAYMENT",
  LEADS: "LEADS",
  OUTREACH: "OUTREACH",
  SENDING: "SENDING",
  DONE: "DONE",
} as const satisfies Record<string, Stage>;

export const COLLECT_STAGES: Stage[] = [
  STAGE.COLLECT_INDUSTRY,
  STAGE.COLLECT_ROLE,
  STAGE.COLLECT_LOCATION,
  STAGE.COLLECT_AGENCY_PITCH,
];

export const WELCOME_MESSAGE = `Hi, I'm LeadClaw 🦞
I find local businesses that likely need social media marketing — then draft outreach so your agency can win them as clients.

You already have the solution. I handle prospecting: scan directories, score social gaps, and personalize cold email to owners who need help.

Let's configure your prospecting run.

Which local business industry should I scan? (e.g. restaurants, dental, fitness)`;

export const AGENT_PROMPTS: Record<
  | typeof STAGE.COLLECT_INDUSTRY
  | typeof STAGE.COLLECT_ROLE
  | typeof STAGE.COLLECT_LOCATION
  | typeof STAGE.COLLECT_AGENCY_PITCH,
  { question: string; placeholder: string }
> = {
  [STAGE.COLLECT_INDUSTRY]: {
    question: "Which local business industry should I scan?",
    placeholder: "e.g. restaurants, dental clinics, boutique fitness...",
  },
  [STAGE.COLLECT_ROLE]: {
    question: "Who at those businesses should receive outreach?",
    placeholder: "e.g. owner, marketing director, office manager...",
  },
  [STAGE.COLLECT_LOCATION]: {
    question: "What area should I search?",
    placeholder: "e.g. Austin TX, Brooklyn NY, Miami-Dade...",
  },
  [STAGE.COLLECT_AGENCY_PITCH]: {
    question: "How should I introduce your agency?",
    placeholder: "e.g. BrightAds — done-for-you social & ad creative for local brands",
  },
};

export function confirmMessage(
  field: "industry" | "role" | "location" | "agencyPitch",
  value: string
): string {
  switch (field) {
    case "industry":
      return `Prospect vertical locked: ${value}.\n\nWho at those businesses should receive outreach?`;
    case "role":
      return `Contact profile set: ${value}.\n\nWhat area should I search?`;
    case "location":
      return `Search radius assigned: ${value}.\n\nHow should I introduce your agency in outreach?`;
    case "agencyPitch":
      return `Agency positioning stored: ${value}.\n\nInitiating social presence scan — ranking local businesses by marketing gap score.`;
  }
}

export const ACTIVITY_STEPS = [
  "🔍 Indexing local business listings and social profiles...",
  "📊 Auditing Instagram, Facebook, and Google posting cadence...",
  "🧠 Scoring social media marketing need (content gaps, engagement decay)...",
  "💳 Full lead enrichment requires payment to unlock complete results.",
] as const;

export const TIMING = {
  activityDelayMs: 1500,
  thinkingMs: 400,
  paymentProcessingMs: 2000,
  sendingMs: 2000,
  agentReplyMs: 450,
} as const;

export function getScoreLevel(score: number): "High" | "Medium" | "Low" {
  if (score >= 85) return "High";
  if (score >= 60) return "Medium";
  return "Low";
}

export function isCollectStage(stage: Stage): boolean {
  return COLLECT_STAGES.includes(stage);
}

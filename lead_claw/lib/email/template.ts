import type { Lead } from "@/data/leads";
import { agencyNameFromPitch, type CampaignProfile } from "@/lib/campaign";

export type OutreachEmail = {
  subject: string;
  body: string;
};

/** Master template — tokens replaced per lead at preview time. */
export const OUTREACH_TEMPLATE = {
  subject: "{{businessName}} — quick question about your social presence",
  body: `Hi {{firstName}},

I was researching {{industry}} businesses in {{location}} and came across {{businessName}}. From the outside, it looks like there's room to level up your social presence — {{socialGap}}.

{{agencyPitch}}

We handle content and posting so you can stay focused on running the business. Open to a 15-minute call this week?

{{agencyName}}`,
} as const;

type TokenMap = Record<string, string>;

function buildTokens(campaign: CampaignProfile, lead: Lead): TokenMap {
  return {
    firstName: lead.contactFirstName,
    businessName: lead.businessName,
    location: lead.location,
    industry: campaign.industry,
    role: campaign.role,
    socialGap: lead.reason.toLowerCase(),
    agencyPitch: campaign.agencyPitch,
    agencyName: agencyNameFromPitch(campaign.agencyPitch),
  };
}

export function applyTemplate(
  template: OutreachEmail,
  campaign: CampaignProfile,
  lead: Lead
): OutreachEmail {
  const tokens = buildTokens(campaign, lead);

  const replace = (text: string) =>
    text.replace(/\{\{(\w+)\}\}/g, (_, key: string) => tokens[key] ?? `{{${key}}}`);

  return {
    subject: replace(template.subject),
    body: replace(template.body),
  };
}

export function buildOutreachEmail(
  campaign: CampaignProfile,
  lead: Lead,
  template: OutreachEmail = OUTREACH_TEMPLATE
): OutreachEmail {
  return applyTemplate(template, campaign, lead);
}

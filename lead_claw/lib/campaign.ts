/** Targeting + agency context for prospecting local businesses that need SMM. */
export type CampaignProfile = {
  /** Local business vertical to prospect (e.g. dental clinics, restaurants). */
  industry: string;
  /** Decision-maker at the local business (e.g. owner, marketing director). */
  role: string;
  /** Geographic area to scan. */
  location: string;
  /** Agency name + how you pitch social/ad services (you already deliver the solution). */
  agencyPitch: string;
};

export function emptyCampaign(): CampaignProfile {
  return {
    industry: "",
    role: "",
    location: "",
    agencyPitch: "",
  };
}

export function isCampaignReady(campaign: CampaignProfile): boolean {
  return Boolean(
    campaign.industry.trim() &&
      campaign.role.trim() &&
      campaign.location.trim() &&
      campaign.agencyPitch.trim()
  );
}

export function campaignNiche(campaign: CampaignProfile): string {
  return `${campaign.industry} (${campaign.location})`;
}

/** Best-effort agency name from pitch for email sign-off. */
export function agencyNameFromPitch(pitch: string): string {
  const firstSentence = pitch.split(/[.—–-]\s/)[0]?.trim();
  if (firstSentence && firstSentence.length <= 40) return firstSentence;
  const words = pitch.trim().split(/\s+/).slice(0, 3).join(" ");
  return words || "Your agency";
}

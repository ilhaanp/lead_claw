"use client";

import type { CampaignProfile } from "@/lib/campaign";

type CampaignMemoryProps = {
  campaign: CampaignProfile;
};

const FIELDS: { key: keyof CampaignProfile; label: string }[] = [
  { key: "industry", label: "Prospect industry" },
  { key: "role", label: "Contact role" },
  { key: "location", label: "Search area" },
  { key: "agencyPitch", label: "Agency pitch" },
];

export function CampaignMemory({ campaign }: CampaignMemoryProps) {
  const filled = FIELDS.filter((f) => campaign[f.key].trim()).length;

  if (filled === 0) return null;

  return (
    <div className="mt-6 rounded-xl border border-white/[0.08] bg-[#111111] p-4">
      <p className="text-[10px] font-semibold uppercase tracking-widest text-zinc-500">
        Prospecting Config
      </p>
      <ul className="mt-3 space-y-2">
        {FIELDS.map(({ key, label }) => {
          const value = campaign[key].trim();
          return (
            <li key={key} className="text-xs">
              <span className="text-zinc-500">{label}</span>
              <p
                className={`mt-0.5 truncate font-medium transition-colors duration-200 ${
                  value ? "text-[#f97316]" : "text-zinc-600"
                }`}
              >
                {value || "—"}
              </p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

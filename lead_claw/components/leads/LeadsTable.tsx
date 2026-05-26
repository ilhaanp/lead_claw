"use client";

import type { Lead } from "@/data/leads";
import { getScoreLevel } from "@/lib/agentFlow";

type LeadsTableProps = {
  leads: Lead[];
  niche: string;
  onPreviewOutreach: () => void;
  onLaunchCampaign: () => void;
};

function ScoreBadge({ score }: { score: number }) {
  const level = getScoreLevel(score);
  const styles =
    level === "High"
      ? "bg-emerald-500/15 text-emerald-400 ring-emerald-500/20"
      : level === "Medium"
        ? "bg-amber-500/15 text-amber-400 ring-amber-500/20"
        : "bg-red-500/15 text-red-400 ring-red-500/20";

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset ${styles}`}
      title="Likelihood this local business needs social media marketing help"
    >
      {score} · {level} need
    </span>
  );
}

export function LeadsTable({
  leads,
  niche,
  onPreviewOutreach,
  onLaunchCampaign,
}: LeadsTableProps) {
  return (
    <div className="flex w-full justify-start animate-message-in">
      <div className="w-full max-w-4xl rounded-2xl border border-white/[0.08] bg-[#111111] p-4 shadow-[0_0_0_1px_rgba(255,255,255,0.06)] md:p-5">
        <p className="mb-3 text-[10px] font-semibold uppercase tracking-widest text-zinc-500">
          Local prospects · social gap signals
        </p>
        <div className="overflow-x-auto rounded-xl border border-white/[0.06]">
          <table className="w-full min-w-[640px] text-left text-xs md:text-sm">
            <thead>
              <tr className="border-b border-white/[0.08] bg-white/[0.03] text-zinc-400">
                <th className="px-3 py-2.5 font-medium">Business Name</th>
                <th className="px-3 py-2.5 font-medium">Location</th>
                <th className="px-3 py-2.5 font-medium">SMM Need</th>
                <th className="px-3 py-2.5 font-medium">Social gap</th>
                <th className="px-3 py-2.5 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {leads.map((lead, index) => (
                <tr
                  key={lead.id}
                  className="border-b border-white/[0.04] text-zinc-300 last:border-0 animate-row-in"
                  style={{ animationDelay: `${index * 40}ms` }}
                >
                  <td className="px-3 py-2.5 font-medium text-zinc-100">
                    {lead.businessName}
                  </td>
                  <td className="px-3 py-2.5">{lead.location}</td>
                  <td className="px-3 py-2.5">
                    <ScoreBadge score={lead.score} />
                  </td>
                  <td className="max-w-[200px] px-3 py-2.5 text-zinc-400">
                    {lead.reason}
                  </td>
                  <td className="px-3 py-2.5">
                    <span className="text-emerald-400/90">{lead.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-zinc-300">
          Identified {leads.length} local{" "}
          <span className="text-[#f97316]">{niche}</span> businesses with weak
          or inconsistent social presence — strong fit for agency outreach.
          <br />
          <br />
          Preview and edit your outreach email before sending to high-need
          prospects.
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={onPreviewOutreach}
            className="rounded-xl border border-white/10 px-4 py-2.5 text-sm font-medium text-zinc-200 transition-all duration-200 ease-out hover:bg-white/5"
          >
            Preview Agency Outreach
          </button>
          <button
            type="button"
            onClick={onLaunchCampaign}
            className="rounded-xl bg-[#f97316] px-4 py-2.5 text-sm font-semibold text-[#0a0a0a] transition-all duration-200 ease-out hover:brightness-110"
          >
            Launch Outreach
          </button>
        </div>
      </div>
    </div>
  );
}

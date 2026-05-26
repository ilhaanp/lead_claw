"use client";

import type { Stage } from "@/lib/agentFlow";

type SidebarProps = {
  stage: Stage;
  leadsFound: number;
  emailsSent: number;
  onNewCampaign: () => void;
};

function statusLabel(stage: Stage): string {
  switch (stage) {
    case "WELCOME":
    case "COLLECT_CUSTOMER":
    case "COLLECT_PRODUCT":
      return "Configuring ICP";
    case "ACTIVITY_FEED":
      return "Scanning directories";
    case "PAYMENT":
      return "Awaiting enrichment unlock";
    case "LEADS":
      return "Leads scored & staged";
    case "OUTREACH":
      return "Drafting outreach";
    case "SENDING":
      return "Dispatching emails";
    case "DONE":
      return "Campaign live";
    default:
      return "Standby";
  }
}

export function Sidebar({
  stage,
  leadsFound,
  emailsSent,
  onNewCampaign,
}: SidebarProps) {
  const isLive = stage === "DONE";

  return (
    <aside className="flex h-full w-[280px] shrink-0 flex-col border-r border-white/[0.08] bg-[#0a0a0a] p-5">
      <div>
        <div className="flex items-center gap-2">
          <span className="text-xl" aria-hidden>
            🦞
          </span>
          <h1 className="font-display text-2xl font-extrabold tracking-tight text-[#f97316]">
            LeadClaw
          </h1>
        </div>
        <p className="mt-1 text-xs font-medium uppercase tracking-widest text-zinc-500">
          Autonomous Outbound
        </p>
      </div>

      <div className="mt-8 space-y-4">
        <StatRow label="Leads Found" value={leadsFound.toString()} />
        <StatRow label="Emails Sent" value={emailsSent.toString()} />
        <StatRow label="Open Rate" value="22%" accent />
      </div>

      <div className="mt-6 rounded-xl border border-white/[0.08] bg-[#111111] p-4">
        <p className="text-[10px] font-semibold uppercase tracking-widest text-zinc-500">
          Campaign Status
        </p>
        <div className="mt-2 flex items-center gap-2">
          <span
            className={`h-2 w-2 rounded-full ${
              isLive
                ? "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.6)]"
                : "animate-pulse bg-[#f97316]"
            }`}
          />
          <p className="text-sm font-medium text-zinc-200">{statusLabel(stage)}</p>
        </div>
      </div>

      <button
        type="button"
        onClick={onNewCampaign}
        className="mt-auto w-full rounded-xl bg-[#f97316] px-4 py-3 text-sm font-semibold text-[#0a0a0a] transition-all duration-200 ease-out hover:brightness-110 active:scale-[0.98]"
      >
        New Campaign
      </button>
    </aside>
  );
}

function StatRow({
  label,
  value,
  accent,
}: {
  label: string;
  value: string;
  accent?: boolean;
}) {
  return (
    <div className="flex items-center justify-between rounded-lg bg-[#111111] px-4 py-3">
      <span className="text-xs text-zinc-500">{label}</span>
      <span
        className={`text-sm font-semibold tabular-nums ${
          accent ? "text-[#f97316]" : "text-zinc-100"
        }`}
      >
        {value}
      </span>
    </div>
  );
}

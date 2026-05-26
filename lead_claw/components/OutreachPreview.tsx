"use client";

import type { Lead } from "@/data/leads";

type OutreachPreviewProps = {
  lead: Lead;
  industry: string;
  product: string;
  onApprove: () => void;
};

export function OutreachPreview({
  lead,
  industry,
  product,
  onApprove,
}: OutreachPreviewProps) {
  const subject = `Quick question about ${lead.businessName}'s online presence`;

  const body = `Hi ${lead.contactFirstName},

I came across ${lead.businessName} and noticed there might be an opportunity to grow your customer reach through social media.

I help ${lead.location} ${industry} businesses get more customers through targeted content — without adding to your workload.

${product ? `We specialize in ${product}.` : ""}

Would you be open to a 15-minute call this week?

[Your Name]
LeadClaw`;

  return (
    <div className="flex w-full justify-start animate-message-in">
      <div className="w-full max-w-2xl rounded-2xl border border-white/[0.08] bg-[#111111] p-5 shadow-[0_0_0_1px_rgba(255,255,255,0.06)]">
        <p className="text-[10px] font-semibold uppercase tracking-widest text-zinc-500">
          Outreach Preview
        </p>
        <p className="mt-2 text-sm font-medium text-zinc-200">
          Subject: {subject}
        </p>

        <pre className="mt-4 whitespace-pre-wrap rounded-xl border border-white/[0.06] bg-black/30 p-4 font-sans text-sm leading-relaxed text-zinc-300">
          {body.trim()}
        </pre>

        <div className="my-4 border-t border-white/[0.08]" />

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            className="rounded-xl border border-white/10 px-4 py-2.5 text-sm font-medium text-zinc-200 transition-all duration-200 ease-out hover:bg-white/5"
          >
            Edit Template
          </button>
          <button
            type="button"
            onClick={onApprove}
            className="rounded-xl bg-[#f97316] px-4 py-2.5 text-sm font-semibold text-[#0a0a0a] transition-all duration-200 ease-out hover:brightness-110"
          >
            Approve & Send to 12 High Leads
          </button>
        </div>
      </div>
    </div>
  );
}

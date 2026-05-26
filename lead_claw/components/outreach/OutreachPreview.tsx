"use client";

import { useCallback, useMemo, useState } from "react";
import type { Lead } from "@/data/leads";
import type { CampaignProfile } from "@/lib/campaign";
import {
  buildOutreachEmail,
  OUTREACH_TEMPLATE,
  type OutreachEmail,
} from "@/lib/email/template";

type OutreachPreviewProps = {
  lead: Lead;
  campaign: CampaignProfile;
  onApprove: () => void;
};

export function OutreachPreview({
  lead,
  campaign,
  onApprove,
}: OutreachPreviewProps) {
  const personalizedDefault = useMemo(
    () => buildOutreachEmail(campaign, lead),
    [campaign, lead]
  );

  const [email, setEmail] = useState<OutreachEmail>(personalizedDefault);
  const [isEditing, setIsEditing] = useState(false);

  const resetToPersonalized = useCallback(() => {
    setEmail(buildOutreachEmail(campaign, lead));
  }, [campaign, lead]);

  const resetToMasterTemplate = useCallback(() => {
    setEmail(buildOutreachEmail(campaign, lead, OUTREACH_TEMPLATE));
  }, [campaign, lead]);

  return (
    <div className="flex w-full justify-start animate-message-in">
      <div className="w-full max-w-2xl rounded-2xl border border-white/[0.08] bg-[#111111] p-5 shadow-[0_0_0_1px_rgba(255,255,255,0.06)]">
        <p className="text-[10px] font-semibold uppercase tracking-widest text-zinc-500">
          Agency outreach preview
        </p>
        <p className="mt-1 text-xs text-zinc-500">
          Pitching social services to {lead.businessName} · {lead.contactFirstName}
        </p>

        {isEditing ? (
          <div className="mt-4 space-y-3">
            <label className="block text-xs text-zinc-500">
              Subject
              <input
                type="text"
                value={email.subject}
                onChange={(e) =>
                  setEmail((prev) => ({ ...prev, subject: e.target.value }))
                }
                className="mt-1 w-full rounded-lg border border-white/10 bg-black/30 px-3 py-2 text-sm text-zinc-100 outline-none focus:border-[#f97316]/50 focus:ring-1 focus:ring-[#f97316]/30"
              />
            </label>
            <label className="block text-xs text-zinc-500">
              Body
              <textarea
                value={email.body}
                onChange={(e) =>
                  setEmail((prev) => ({ ...prev, body: e.target.value }))
                }
                rows={12}
                className="mt-1 w-full resize-y rounded-lg border border-white/10 bg-black/30 px-3 py-2 font-sans text-sm leading-relaxed text-zinc-100 outline-none focus:border-[#f97316]/50 focus:ring-1 focus:ring-[#f97316]/30"
              />
            </label>
            <p className="text-[11px] text-zinc-600">
              Tip: use tokens like {"{{firstName}}"}, {"{{businessName}}"},{" "}
              {"{{socialGap}}"} — &quot;Reset tokens&quot; reapplies them for this
              lead.
            </p>
          </div>
        ) : (
          <>
            <p className="mt-3 text-sm font-medium text-zinc-200">
              Subject: {email.subject}
            </p>
            <pre className="mt-4 whitespace-pre-wrap rounded-xl border border-white/[0.06] bg-black/30 p-4 font-sans text-sm leading-relaxed text-zinc-300">
              {email.body}
            </pre>
          </>
        )}

        <div className="my-4 border-t border-white/[0.08]" />

        <div className="flex flex-wrap gap-2">
          {isEditing ? (
            <>
              <button
                type="button"
                onClick={() => {
                  resetToPersonalized();
                  setIsEditing(false);
                }}
                className="rounded-xl border border-white/10 px-4 py-2.5 text-sm font-medium text-zinc-200 transition-all duration-200 ease-out hover:bg-white/5"
              >
                Done editing
              </button>
              <button
                type="button"
                onClick={resetToPersonalized}
                className="rounded-xl border border-[#f97316]/30 px-4 py-2.5 text-sm font-medium text-[#f97316] transition-all duration-200 ease-out hover:bg-[#f97316]/10"
              >
                Reset tokens
              </button>
              <button
                type="button"
                onClick={resetToMasterTemplate}
                className="rounded-xl border border-white/10 px-4 py-2.5 text-sm font-medium text-zinc-400 transition-all duration-200 ease-out hover:bg-white/5"
              >
                Restore default template
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => setIsEditing(true)}
              className="rounded-xl border border-white/10 px-4 py-2.5 text-sm font-medium text-zinc-200 transition-all duration-200 ease-out hover:bg-white/5"
            >
              Edit email
            </button>
          )}
          <button
            type="button"
            onClick={onApprove}
            disabled={isEditing || !email.subject.trim() || !email.body.trim()}
            className="rounded-xl bg-[#f97316] px-4 py-2.5 text-sm font-semibold text-[#0a0a0a] transition-all duration-200 ease-out hover:brightness-110 disabled:opacity-50"
          >
            Approve & Send to 12 High-Need Prospects
          </button>
        </div>
      </div>
    </div>
  );
}

"use client";

export function CampaignSummary() {
  return (
    <div className="flex w-full justify-start animate-message-in">
      <div className="w-full max-w-sm rounded-2xl border border-[#f97316]/20 bg-[#111111] p-5 shadow-[0_0_24px_rgba(249,115,22,0.08)]">
        <p className="text-[10px] font-semibold uppercase tracking-widest text-[#f97316]">
          Agency outreach summary
        </p>
        <ul className="mt-3 space-y-2 text-sm text-zinc-300">
          <li className="flex justify-between">
            <span className="text-zinc-500">Emails sent</span>
            <span className="font-semibold text-zinc-100">12</span>
          </li>
          <li className="flex justify-between">
            <span className="text-zinc-500">Est. owner reply rate</span>
            <span className="font-semibold text-zinc-100">18–24%</span>
          </li>
          <li className="flex justify-between">
            <span className="text-zinc-500">Follow-up sequence</span>
            <span className="font-semibold text-zinc-100">+3 days</span>
          </li>
        </ul>
      </div>
    </div>
  );
}

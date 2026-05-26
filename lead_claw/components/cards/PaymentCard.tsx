"use client";

type PaymentCardProps = {
  processing: boolean;
  onContinueFree: () => void;
  onPay: () => void;
};

export function PaymentCard({
  processing,
  onContinueFree,
  onPay,
}: PaymentCardProps) {
  return (
    <div className="flex w-full justify-start animate-message-in">
      <div className="w-full max-w-md rounded-2xl border border-white/[0.08] bg-[#111111] p-5 shadow-[0_0_0_1px_rgba(255,255,255,0.06)]">
        <p className="text-base font-semibold text-zinc-100">
          🔒 Unlock full prospect list
        </p>
        <p className="mt-1 text-xs text-zinc-500">
          Ranked by social media marketing need
        </p>

        <div className="mt-4 space-y-2 text-sm">
          <div className="flex items-center justify-between rounded-lg px-3 py-2 text-zinc-400">
            <span>Free tier</span>
            <span className="text-zinc-200">→ 10 local businesses</span>
          </div>
          <div className="pro-tier-pulse flex items-center justify-between rounded-lg border border-[#f97316]/30 bg-[#f97316]/10 px-3 py-2">
            <span className="font-medium text-[#f97316]">Pro (today)</span>
            <span className="font-semibold text-[#f97316]">→ 47 prospects · $4</span>
          </div>
        </div>

        <div className="mt-5 flex flex-col gap-2 sm:flex-row">
          <button
            type="button"
            onClick={onContinueFree}
            disabled={processing}
            className="flex-1 rounded-xl border border-white/10 px-4 py-2.5 text-sm font-medium text-zinc-200 transition-all duration-200 ease-out hover:bg-white/5 disabled:opacity-50"
          >
            Continue Free
          </button>
          <button
            type="button"
            onClick={onPay}
            disabled={processing}
            className="flex-1 rounded-xl bg-[#f97316] px-4 py-2.5 text-sm font-semibold text-[#0a0a0a] transition-all duration-200 ease-out hover:brightness-110 disabled:opacity-50"
          >
            {processing ? "Processing payment..." : "Pay $4 USDC"}
          </button>
        </div>
      </div>
    </div>
  );
}

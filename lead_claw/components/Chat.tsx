"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { getLeadsForCampaign } from "@/data/leads";
import type { Lead } from "@/data/leads";
import {
  ACTIVITY_STEPS,
  parseIndustry,
  parseLocation,
  STAGE,
  TIMING,
  WELCOME_MESSAGE,
  type Stage,
} from "@/lib/agentFlow";
import { ActivityFeed } from "./ActivityFeed";
import { CampaignSummary } from "./CampaignSummary";
import { LeadsTable } from "./LeadsTable";
import { Message, TypingIndicator } from "./Message";
import { OutreachPreview } from "./OutreachPreview";
import { PaymentCard } from "./PaymentCard";
import { Sidebar } from "./Sidebar";

type ChatItem =
  | { id: string; kind: "text"; role: "agent" | "user"; content: string }
  | { id: string; kind: "payment" }
  | { id: string; kind: "leads"; leads: Lead[]; niche: string }
  | { id: string; kind: "outreach"; lead: Lead }
  | { id: string; kind: "summary" };

function uid() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function Chat() {
  const [stage, setStage] = useState<Stage>(STAGE.WELCOME);
  const [items, setItems] = useState<ChatItem[]>([]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);

  const [customerInput, setCustomerInput] = useState("");
  const [productInput, setProductInput] = useState("");
  const [leads, setLeads] = useState<Lead[]>([]);
  const [activityMessages, setActivityMessages] = useState<string[]>([]);
  const [paymentProcessing, setPaymentProcessing] = useState(false);
  const [emailsSent, setEmailsSent] = useState(0);

  const scrollRef = useRef<HTMLDivElement>(null);
  const timeoutsRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const location = parseLocation(customerInput);
  const industry = parseIndustry(customerInput);
  const niche = industry;

  const clearTimeouts = useCallback(() => {
    timeoutsRef.current.forEach(clearTimeout);
    timeoutsRef.current = [];
  }, []);

  const schedule = useCallback((fn: () => void, ms: number) => {
    const id = setTimeout(fn, ms);
    timeoutsRef.current.push(id);
  }, []);

  const scrollToBottom = useCallback(() => {
    requestAnimationFrame(() => {
      scrollRef.current?.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: "smooth",
      });
    });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [items, thinking, activityMessages, scrollToBottom]);

  const addAgentText = useCallback((content: string) => {
    setItems((prev) => [
      ...prev,
      { id: uid(), kind: "text", role: "agent", content },
    ]);
  }, []);

  const addUserText = useCallback((content: string) => {
    setItems((prev) => [
      ...prev,
      { id: uid(), kind: "text", role: "user", content },
    ]);
  }, []);

  const withThinking = useCallback(
    (fn: () => void, delay: number = TIMING.agentReplyMs) => {
      setThinking(true);
      schedule(() => {
        setThinking(false);
        fn();
      }, delay);
    },
    [schedule]
  );

  const startWelcome = useCallback(() => {
    clearTimeouts();
    setStage(STAGE.WELCOME);
    setItems([{ id: uid(), kind: "text", role: "agent", content: WELCOME_MESSAGE }]);
    setInput("");
    setThinking(false);
    setCustomerInput("");
    setProductInput("");
    setLeads([]);
    setActivityMessages([]);
    setPaymentProcessing(false);
    setEmailsSent(0);
    schedule(() => setStage(STAGE.COLLECT_CUSTOMER), 300);
  }, [clearTimeouts, schedule]);

  useEffect(() => {
    startWelcome();
    return () => clearTimeouts();
  }, [startWelcome, clearTimeouts]);

  const runActivityFeed = useCallback(() => {
    setStage(STAGE.ACTIVITY_FEED);
    setActivityMessages([]);
    let step = 0;

    const nextStep = () => {
      if (step >= ACTIVITY_STEPS.length) {
        setStage(STAGE.PAYMENT);
        setItems((prev) => [...prev, { id: uid(), kind: "payment" }]);
        return;
      }

      withThinking(() => {
        const message = ACTIVITY_STEPS[step];
        setActivityMessages((prev) => [...prev, message]);
        step += 1;
        schedule(nextStep, TIMING.activityDelayMs);
      }, TIMING.thinkingMs);
    };

    nextStep();
  }, [schedule, withThinking]);

  const showLeads = useCallback(
    (count: number) => {
      const campaignLeads = getLeadsForCampaign(location, count);
      setLeads(campaignLeads);
      setStage(STAGE.LEADS);
      setItems((prev) => [
        ...prev,
        {
          id: uid(),
          kind: "leads",
          leads: campaignLeads,
          niche,
        },
      ]);
    },
    [location, niche]
  );

  const handleSubmit = () => {
    const value = input.trim();
    if (!value || thinking) return;

    if (stage !== STAGE.COLLECT_CUSTOMER && stage !== STAGE.COLLECT_PRODUCT) {
      return;
    }

    addUserText(value);
    setInput("");

    if (stage === STAGE.COLLECT_CUSTOMER) {
      setCustomerInput(value);
      withThinking(() => {
        addAgentText(`Got it — ${value}. What are you selling?`);
        setStage(STAGE.COLLECT_PRODUCT);
      });
      return;
    }

    if (stage === STAGE.COLLECT_PRODUCT) {
      setProductInput(value);
      withThinking(() => {
        addAgentText(
          "Perfect. I'll set up email outreach. Let me find your leads now."
        );
        schedule(runActivityFeed, 400);
      });
    }
  };

  const handleContinueFree = () => {
    withThinking(() => {
      addAgentText(
        "Deploying free-tier enrichment — surfacing top 10 scored accounts."
      );
      schedule(() => showLeads(10), 300);
    });
  };

  const handlePay = () => {
    setPaymentProcessing(true);
    addAgentText("Processing payment...");
    schedule(() => {
      setPaymentProcessing(false);
      addAgentText("✅ Payment confirmed. Unlocking all 47 leads...");
      schedule(() => showLeads(47), 400);
    }, TIMING.paymentProcessingMs);
  };

  const handlePreviewOutreach = () => {
    const topLead = leads[0];
    if (!topLead) return;
    setStage(STAGE.OUTREACH);
    setItems((prev) => [
      ...prev,
      { id: uid(), kind: "outreach", lead: topLead },
    ]);
  };

  const handleLaunchCampaign = () => {
    setStage(STAGE.SENDING);
    addAgentText("📤 Sending personalized emails...");
    schedule(() => {
      addAgentText(`✅ Campaign launched.
12 emails sent. I'll notify you when responses come in.

Average response time: 2-4 hours.`);
      setEmailsSent(12);
      setItems((prev) => [...prev, { id: uid(), kind: "summary" }]);
      setStage(STAGE.DONE);
    }, TIMING.sendingMs);
  };

  const inputEnabled =
    stage === STAGE.COLLECT_CUSTOMER || stage === STAGE.COLLECT_PRODUCT;

  const placeholder =
    stage === STAGE.COLLECT_CUSTOMER
      ? "Industry, role, and location..."
      : stage === STAGE.COLLECT_PRODUCT
        ? "Describe what you're selling..."
        : "Autonomous workflow in progress...";

  const sidebarLeads =
    leads.length > 0
      ? leads.length
      : stage === STAGE.ACTIVITY_FEED
        ? 847
        : stage === STAGE.DONE || stage === STAGE.SENDING
          ? leads.length || 12
          : 0;

  return (
    <div className="flex h-screen w-full overflow-hidden bg-[#0a0a0a]">
      <Sidebar
        stage={stage}
        leadsFound={sidebarLeads || (stage === STAGE.DONE ? 47 : 0)}
        emailsSent={emailsSent}
        onNewCampaign={startWelcome}
      />

      <section className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center gap-2 border-b border-white/[0.08] px-4 py-3 md:hidden">
          <span className="text-lg">🦞</span>
          <span className="font-display text-lg font-bold text-[#f97316]">
            LeadClaw
          </span>
        </header>

        <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-6 md:px-8">
          <div className="mx-auto flex w-full max-w-3xl flex-col gap-3">
            {items.map((item) => {
              if (item.kind === "text") {
                return (
                  <Message key={item.id} role={item.role}>
                    <span className="whitespace-pre-wrap">{item.content}</span>
                  </Message>
                );
              }
              if (item.kind === "payment") {
                return (
                  <PaymentCard
                    key={item.id}
                    processing={paymentProcessing}
                    onContinueFree={handleContinueFree}
                    onPay={handlePay}
                  />
                );
              }
              if (item.kind === "leads") {
                return (
                  <LeadsTable
                    key={item.id}
                    leads={item.leads}
                    niche={item.niche}
                    onPreviewOutreach={handlePreviewOutreach}
                    onLaunchCampaign={handleLaunchCampaign}
                  />
                );
              }
              if (item.kind === "outreach") {
                return (
                  <OutreachPreview
                    key={item.id}
                    lead={item.lead}
                    industry={industry}
                    product={productInput}
                    onApprove={handleLaunchCampaign}
                  />
                );
              }
              if (item.kind === "summary") {
                return <CampaignSummary key={item.id} />;
              }
              return null;
            })}

            {stage === STAGE.ACTIVITY_FEED && activityMessages.length > 0 && (
              <ActivityFeed messages={activityMessages} />
            )}

            {thinking && <TypingIndicator />}
          </div>
        </div>

        <div className="border-t border-white/[0.08] bg-[#0a0a0a]/95 px-4 py-4 backdrop-blur-sm md:px-8">
          <div className="mx-auto flex w-full max-w-3xl gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSubmit();
                }
              }}
              disabled={!inputEnabled || thinking}
              placeholder={placeholder}
              className="h-12 flex-1 rounded-xl border border-white/10 bg-[#111111] px-4 text-sm text-zinc-100 outline-none transition-all duration-200 ease-out placeholder:text-zinc-600 focus:border-[#f97316]/50 focus:ring-2 focus:ring-[#f97316]/20 disabled:cursor-not-allowed disabled:opacity-50"
            />
            <button
              type="button"
              onClick={handleSubmit}
              disabled={!inputEnabled || !input.trim() || thinking}
              className="h-12 rounded-xl bg-[#f97316] px-5 text-sm font-semibold text-[#0a0a0a] transition-all duration-200 ease-out hover:brightness-110 active:scale-[0.98] disabled:opacity-40"
            >
              Send
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

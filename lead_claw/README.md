# LeadClaw

Demo app for **ad & social agencies** prospecting **local businesses** that likely need social media marketing. Fully client-side — no external APIs required.

## Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

```
app/                    # Next.js App Router
  page.tsx              # Entry → Chat
  layout.tsx
  globals.css
components/
  chat/                 # Conversation orchestrator + activity feed
  layout/               # Sidebar
  campaign/             # Prospecting config + summary
  leads/                # Scored prospects table
  outreach/             # Editable email preview
  cards/                # Payment unlock card
  ui/                   # Message bubbles, typing indicator
data/
  leads.ts              # Hardcoded local business prospects
lib/
  agentFlow.ts          # Stage machine + copy
  campaign.ts           # CampaignProfile type + helpers
  email/
    template.ts         # Outreach template + {{token}} personalization
```

## Email template

Default copy lives in `lib/email/template.ts`. Tokens: `{{firstName}}`, `{{businessName}}`, `{{location}}`, `{{industry}}`, `{{socialGap}}`, `{{agencyPitch}}`, `{{agencyName}}`.

In the demo flow, use **Edit email** on the outreach preview to change subject/body, **Reset tokens** to re-personalize for the current lead, or **Restore default template** to reset the master template.

import { site } from "@/lib/site";
import type { CanvasTone } from "./canvas";

export type PlanV2 = {
  id: string;
  name: string;
  tone: CanvasTone;
  price: string;
  unit?: string;
  note: string;
  blurb: string;
  cta: { label: string; href: string };
  features: string[];
};

// Same prices as /pricing (v1). Keep the two in step until v2 replaces it.
export const plansV2: PlanV2[] = [
  {
    id: "team",
    name: "Team",
    tone: "moss",
    price: "$20",
    unit: "per person a month",
    note: "Agents included, unlimited",
    blurb: "Your people and their AI agents, working as one team.",
    cta: { label: "Get early access", href: site.earlyAccess },
    features: [
      "Unlimited agents on every seat",
      "Every computer your team owns, no limit",
      "Channels, DMs, threads, tasks and pages",
      "Orchestration across computers",
      "Real terminals and an agent browser",
      "Autonomy levels, approvals and audit trail",
      "Slack and Teams sync, both ways",
      "Jira, Linear, ClickUp and GitHub",
      "Desktop, web and CLI",
    ],
  },
  {
    id: "machine",
    name: "Workspace machine",
    tone: "slate",
    price: "$99",
    unit: "per machine a month",
    note: "Optional add-on, prorated",
    blurb: "Agents that keep working when laptops close, on a machine the whole team shares.",
    cta: { label: "When do I need one?", href: "/v2/pricing#questions" },
    features: [
      "Your hardware, like a Mac mini in the office",
      "Shared by the team, not just whoever set it up",
      "Scheduled agents keep working while you sleep",
      "Admins choose who can run agents on it",
      "Stays with the workspace when people leave",
      "Connects with one single-use setup code",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    tone: "rust",
    price: "Custom",
    note: "Set up with you",
    blurb: "Cyborg inside your company: your infrastructure, your hardware, your systems.",
    cta: { label: "Talk to a human", href: site.contact },
    features: [
      "Runs on your own cloud or servers",
      "Agent hardware set up in your office",
      "Connected to your internal tools and data",
      "Your first agents, built with you",
      "Security review and hands-on support",
    ],
  },
];

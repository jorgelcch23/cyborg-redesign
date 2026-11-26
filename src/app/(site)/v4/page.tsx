import type { Metadata } from "next";
import { HeroFull } from "@/components/home/hero-full";
import { WorksWith } from "@/components/home/works-with";
import { ProductShot } from "@/components/home/product-shot";
import {
  AccountsSection,
  AgentsSection,
  CompareSection,
  ComputersSection,
  ControlSection,
  FinalCta,
  LiveSection,
  OrchestrationSection,
  PricingTeaser,
  SessionsSection,
  SlackSection,
  WorkspaceBento,
} from "@/components/home/sections";

export const metadata: Metadata = {
  // design exploration: keep it out of search until it replaces v1
  robots: { index: false, follow: false },
};

/** v1 with a full-screen photo hero; the v1 hero moves down into LiveSection. */
export default function HomeV4() {
  return (
    <>
      <HeroFull />
      <WorksWith />
      <ProductShot />
      <LiveSection />
      <ComputersSection live />
      <AgentsSection live />
      <OrchestrationSection />
      <AccountsSection />
      <SessionsSection />
      <SlackSection />
      <ControlSection />
      <WorkspaceBento />
      <PricingTeaser />
      <CompareSection />
      <FinalCta />
    </>
  );
}

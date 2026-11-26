import { Hero } from "@/components/home/hero";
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

export default function Home() {
  return (
    <>
      <Hero />
      <WorksWith />
      <ProductShot />
      <LiveSection />
      <ComputersSection />
      <AgentsSection />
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

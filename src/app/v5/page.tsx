import { HeroV5 } from "@/components/v5/hero";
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

/** The v4 page (live sections, the v1 hero down in LiveSection) under the v5 hero. */
export default function HomeV5() {
  return (
    <>
      <HeroV5 />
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

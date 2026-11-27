import { Hero } from "@/components/home/hero";
import { WorksWith } from "@/components/home/works-with";
import {
  AgentsSection,
  CompareSection,
  ControlSection,
  FinalCta,
  SessionsSection,
  SlackSection,
} from "@/components/home/sections";
import { ProductShotV7 } from "@/components/v7/product-shot";
import {
  AccountsSectionV7,
  ComputersSectionV7,
  OrchestrationSectionV7,
  WorkspaceBentoV7,
} from "@/components/v7/sections";

/**
 * v7: the v5 page with the v1 hero back on top (no fade on its feed), the
 * computer cards as a row that walks with the scroll, and the app mockups
 * matched to the real app.
 */
export default function HomeV7() {
  return (
    <>
      <Hero fit strip price={false} />
      <WorksWith />
      <ProductShotV7 />
      <ComputersSectionV7 />
      <AgentsSection live work />
      <OrchestrationSectionV7 />
      <AccountsSectionV7 />
      <SessionsSection logos split />
      <SlackSection compact />
      <ControlSection />
      <WorkspaceBentoV7 />
      <CompareSection />
      <FinalCta />
    </>
  );
}

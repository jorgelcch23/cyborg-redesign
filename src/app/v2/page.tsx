import { HeroV2, ProductCanvas } from "@/components/v2/hero";
import {
  AccountsV2,
  AgentsV2,
  CompareV2,
  ComputersV2,
  FinalCtaV2,
  ManifestoV2,
  OrchestrationV2,
  PermissionsV2,
  PricingTeaserV2,
  SessionsV2,
  SlackV2,
  WorksWithV2,
  WorkspaceV2,
} from "@/components/v2/home";

export default function HomeV2() {
  return (
    <>
      <HeroV2 />
      <ProductCanvas />
      <WorksWithV2 />
      <AgentsV2 />
      <ComputersV2 />
      <OrchestrationV2 />
      <AccountsV2 />
      <SessionsV2 />
      <SlackV2 />
      <PermissionsV2 />
      <WorkspaceV2 />
      <CompareV2 />
      <PricingTeaserV2 />
      <ManifestoV2 />
      <FinalCtaV2 />
    </>
  );
}

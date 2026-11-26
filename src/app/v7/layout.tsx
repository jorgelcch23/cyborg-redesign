import type { Metadata } from "next";
import { Footer } from "@/components/site/footer";
import { ScrollReveal } from "@/components/site/scroll-reveal";
import { HeaderV5 } from "@/components/v5/header";

export const metadata: Metadata = {
  title: {
    absolute: "Cyborg — Humans, agents and computers. One team.",
    template: "%s · Cyborg",
  },
  // no prices on the home page for now
  description:
    "Cyborg brings your people, their AI agents and every computer the team owns into one workspace, with permissions you control.",
  // design exploration: keep it out of search until it replaces v1
  robots: { index: false, follow: false },
};

/** v7: the v5 page with the v1 hero back on top, and the app mockups matched to the real app. */
export default function V7Layout({ children }: LayoutProps<"/v7">) {
  return (
    <>
      <HeaderV5 home="/v7" />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer wordmark={false} />
      <ScrollReveal />
    </>
  );
}

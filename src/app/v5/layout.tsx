import type { Metadata } from "next";
import { Footer } from "@/components/site/footer";
import { ScrollReveal } from "@/components/site/scroll-reveal";
import { HeaderV5 } from "@/components/v5/header";

export const metadata: Metadata = {
  title: {
    absolute: "Cyborg — Humans, agents and computers. One team.",
    template: "%s · Cyborg",
  },
  // design exploration: keep it out of search until it replaces v1
  robots: { index: false, follow: false },
};

/** v5: the v4 page under a light, centered hero with the app floating in it. */
export default function V5Layout({ children }: LayoutProps<"/v5">) {
  return (
    <>
      <HeaderV5 />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer />
      <ScrollReveal />
    </>
  );
}

import type { Metadata } from "next";
import { Footer } from "@/components/site/footer";
import { ScrollReveal } from "@/components/site/scroll-reveal";
import { HeaderV5 } from "@/components/v5/header";

export const metadata: Metadata = {
  title: {
    absolute: "Cyborg — The office empties. The work goes on.",
    template: "%s · Cyborg",
  },
  // design exploration: keep it out of search until it replaces v1
  robots: { index: false, follow: false },
};

/** v5: the v4 page under a full-screen photo hero with a header that floats over it. */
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

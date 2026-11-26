import type { Metadata } from "next";
import { Footer } from "@/components/site/footer";
import { ScrollReveal } from "@/components/site/scroll-reveal";
import { HeaderV6 } from "@/components/v6/header";

export const metadata: Metadata = {
  title: {
    absolute: "Cyborg — Half human. Half agent. One team.",
    template: "%s · Cyborg",
  },
  // design exploration: keep it out of search until it replaces v1
  robots: { index: false, follow: false },
};

/** v6: the v4 page (live sections) under a white hero with the cyborg head. */
export default function V6Layout({ children }: LayoutProps<"/v6">) {
  return (
    <>
      <HeaderV6 />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer />
      <ScrollReveal />
    </>
  );
}

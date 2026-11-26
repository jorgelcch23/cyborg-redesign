import type { Metadata } from "next";
import { FooterV3 } from "@/components/v3/footer";
import { HeaderV3 } from "@/components/v3/header";

export const metadata: Metadata = {
  title: {
    absolute: "Cyborg — Humans, agents and computers. One team.",
    template: "%s · Cyborg",
  },
  // design exploration: keep it out of search until it replaces v1
  robots: { index: false, follow: false },
};

export default function V3Layout({ children }: LayoutProps<"/v3">) {
  return (
    <div className="flex min-h-dvh flex-col bg-fog text-ink">
      <HeaderV3 />
      <main id="main" className="flex-1">
        {children}
      </main>
      <FooterV3 />
    </div>
  );
}

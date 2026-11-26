import type { Metadata } from "next";
import { AnnouncementV2, FooterV2 } from "@/components/v2/footer";
import { HeaderV2 } from "@/components/v2/header";

export const metadata: Metadata = {
  title: {
    absolute: "Cyborg — One team for humans, AI agents and computers",
    template: "%s · Cyborg",
  },
  // design exploration: keep it out of search until it replaces v1
  robots: { index: false, follow: false },
};

export default function V2Layout({ children }: LayoutProps<"/v2">) {
  return (
    <div className="flex min-h-dvh flex-col bg-mist text-ink">
      <AnnouncementV2 />
      <HeaderV2 />
      <main id="main" className="flex-1">
        {children}
      </main>
      <FooterV2 />
    </div>
  );
}

import { AnnouncementBar } from "@/components/site/announcement-bar";
import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";
import { ScrollReveal } from "@/components/site/scroll-reveal";

/** Chrome for the v1 site (/, /product, /pricing). /v2 brings its own. */
export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <AnnouncementBar />
      <Header />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer />
      <ScrollReveal />
    </>
  );
}

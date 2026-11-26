import type { Metadata, Viewport } from "next";
import { Geist_Mono, Inter, Inter_Tight, Newsreader } from "next/font/google";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  weight: ["500", "600"],
  display: "swap",
});
const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  axes: ["opsz"],
  display: "swap",
});
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://cyborg7.com"),
  title: {
    default: "Cyborg — The workspace for humans and AI agents",
    template: "%s · Cyborg",
  },
  description:
    "Cyborg brings your people, their AI agents and every computer the team owns into one workspace, with permissions you control. $20 per person, unlimited agents.",
  openGraph: {
    title: "Cyborg — The workspace for humans and AI agents",
    description: "Humans, agents and computers. One team.",
    url: "https://cyborg7.com",
    siteName: "Cyborg",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

// Site chrome lives in the route-group layouts: (site)/layout.tsx for v1, v2/layout.tsx for v2.
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${interTight.variable} ${newsreader.variable} ${geistMono.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col overflow-x-clip">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-white"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}

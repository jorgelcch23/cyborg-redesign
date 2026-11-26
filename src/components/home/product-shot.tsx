import { BrowserChrome } from "@/components/ui/frame";
import { Photo } from "@/components/ui/photo";
import { WorkspaceApp } from "@/components/mockups/workspace-app";

/** The product, sitting on a soft-focus photo of a real desk. */
export function ProductShot() {
  return (
    <section aria-label="The Cyborg workspace" className="px-2 sm:px-3">
      <div className="relative isolate mx-auto max-w-[1240px] overflow-hidden rounded-[28px] bg-[#2a2420]">
        <div aria-hidden className="absolute inset-0 -z-10">
          <Photo name="warmDesk" alt="" sizes="480px" className="scale-125 opacity-90 blur-2xl saturate-[1.15]" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/5 via-black/10 to-black/35" />
        </div>

        <div className="px-3 pt-10 sm:px-10 sm:pt-14 sm:pb-10 lg:px-16">
          <div data-reveal className="mx-auto max-w-[620px] text-center">
            <h2 className="font-serif text-[30px] leading-[1.06] tracking-[-0.02em] text-balance text-white sm:text-[40px]">
              One channel. Humans, agents and the machines they run on.
            </h2>
            <p className="mx-auto mt-4 max-w-[470px] text-[15px] leading-6 text-pretty text-white/75 sm:text-base">
              Ask in a thread and an agent picks it up on the right computer. Everyone sees the work, nobody ferries it
              between tools.
            </p>
          </div>
          {/*
           * Phones get the desktop app, not a squeezed one-column version: the
           * frame keeps a desktop width, is zoomed down, sits ~30px in from the
           * left, and runs off the right and bottom edges like a cropped
           * screenshot. The 640px box is shorter than the frame, so the panel
           * cuts it through the composer and the live chat stays in view. The
           * mockup lays itself out with container queries, so it shows rail +
           * sidebar + channel here too.
           */}
          <div data-reveal className="mt-9 ml-6 h-[640px] w-[880px] [zoom:0.72] sm:mx-auto sm:mt-11 sm:h-auto sm:w-auto sm:max-w-[1000px] sm:[zoom:1]">
            <BrowserChrome url="app.cyborg7.com" className="border-white/20 shadow-[0_40px_90px_-30px_rgb(0_0_0/0.6)]">
              <WorkspaceApp />
            </BrowserChrome>
          </div>
        </div>
      </div>
    </section>
  );
}

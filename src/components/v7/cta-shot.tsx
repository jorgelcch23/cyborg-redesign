import { ArrowDown, ChevronDown, EllipsisVertical, FileText, Monitor, Plus, Search, Sparkles, Users } from "lucide-react";
import { cn } from "@/lib/cn";
import { AppCanvas, Face, Scaled } from "./app-ui";
import { AgentsIcon } from "./icons";

/*
 * The app's Agents page for the closing card, light theme, at the app's own
 * sizes (read off app.cyborg7.com): the header with the online count and the
 * Agents / All sessions / Skills tabs, the search and computer filter, and
 * the table of every agent with its role, computer, model and last activity.
 * Names, machines and roles match the rest of the page.
 */

type Row = { name: string; role: string; computer: string; model: string; active: string; offline?: boolean };

const rows: Row[] = [
  { name: "Iris", role: "Chief of staff", computer: "Mac Ultra", model: "claude-opus-5-5", active: "now" },
  { name: "Apex", role: "Code review & merges", computer: "Mac-mini-2", model: "claude-opus-5-5[1m]", active: "2m ago" },
  { name: "Atlas", role: "PM", computer: "NVIDIA DGX", model: "claude-opus-5-5[1m]", active: "6m ago" },
  { name: "Juno", role: "Launch posts", computer: "Mac-mini-1", model: "claude-sonnet-5-5", active: "14m ago" },
  { name: "Nova", role: "Researcher", computer: "NVIDIA DGX", model: "qwen3.6-35b-a3b", active: "22m ago" },
  { name: "Rhys", role: "App security", computer: "Mac Ultra", model: "claude-opus-5-5", active: "1h ago" },
  { name: "Quinn", role: "E2E & flaky tests", computer: "Ana's MacBook Pro", model: "codex", active: "1h ago" },
  { name: "Echo", role: "Support inbox", computer: "Mac-mini-3", model: "claude-sonnet-5-5", active: "2h ago" },
  { name: "Max", role: "CI & merge queue", computer: "Mac Ultra", model: "claude-opus-5-5", active: "3h ago" },
  { name: "Saul", role: "Mobile", computer: "Theo's ThinkPad", model: "codex", active: "5h ago", offline: true },
  { name: "Lena", role: "SEO & landing pages", computer: "Mac-mini-1", model: "claude-sonnet-5-5", active: "1d ago" },
  { name: "Owen", role: "Data & reports", computer: "NVIDIA DGX", model: "qwen3.6-35b-a3b", active: "1d ago" },
  { name: "Rick", role: "Release notes", computer: "Mac-mini-2", model: "claude-opus-5-5", active: "2d ago" },
];

/* agent · role · computer · model · last active · actions */
const COLS = "grid grid-cols-[210px_180px_190px_200px_110px_minmax(0,1fr)]";

function Count({ children }: { children: string }) {
  return (
    <span className="rounded-full bg-[#e5e7eb] px-[5.6px] py-px text-[11px] leading-4 font-medium text-[#9ca3af]">{children}</span>
  );
}

function Th({ children, sorted }: { children: string; sorted?: boolean }) {
  return (
    <span className={cn("flex items-center gap-1 px-[15px]", sorted ? "text-[#111827]" : "text-[#9ca3af]")}>
      {children}
      <ArrowDown className={cn("size-3", !sorted && "opacity-60")} strokeWidth={2} />
    </span>
  );
}

function AgentsPage() {
  return (
    <AppCanvas active="Agents" me="Seb">
      <section className="flex min-w-0 flex-1 flex-col" aria-label="Agents">
        {/* header: title and online count, the tabs, the two buttons */}
        <div className="flex h-[46px] shrink-0 items-center border-b border-[#e5e7eb] pr-[15px] pl-[15px]">
          <span className="flex items-center gap-[7px] text-[15px] font-semibold">
            <AgentsIcon size={15} className="text-[#6b7280]" />
            Agents
          </span>
          <span className="ml-[9px] flex items-center gap-[5.6px] text-[11px] text-[#6b7280]">
            <span className="size-1.5 rounded-full bg-[#3daa7c]" />
            23/24 online
          </span>
          <span className="mx-[13px] h-4 w-px bg-[#e5e7eb]" />
          <span className="relative flex h-full items-center gap-[7px] px-[9.4px] text-[13px] font-medium">
            <Sparkles className="size-[13px]" strokeWidth={2} />
            Agents
            <Count>24</Count>
            <span className="absolute inset-x-0 -bottom-px h-[2px] rounded-full bg-[#3364dd]" />
          </span>
          <span className="flex h-full items-center gap-[7px] px-[9.4px] text-[13px] font-medium text-[#6b7280]">
            <Users className="size-[13px]" strokeWidth={2} />
            All sessions
            <Count>6</Count>
          </span>
          <span className="flex h-full items-center gap-[7px] px-[9.4px] text-[13px] font-medium text-[#6b7280]">
            <FileText className="size-[13px]" strokeWidth={2} />
            Skills
          </span>
          <span className="ml-auto flex items-center gap-2">
            <span className="inline-flex h-[30px] items-center gap-[5.6px] rounded-[10px] border border-[#e5e7eb] bg-white px-[9.4px] text-[13px] font-medium">
              <Plus className="size-[14px]" strokeWidth={2} />
              New session
            </span>
            <span className="inline-flex h-[30px] items-center gap-[5.6px] rounded-[10px] bg-[#18181b] px-[9.4px] text-[13px] font-medium text-white">
              <Sparkles className="size-[13px]" strokeWidth={2} />
              New agent
            </span>
          </span>
        </div>

        <div className="min-h-0 flex-1 overflow-hidden px-[22px]">
          {/* search, computer filter, access toggle */}
          <div className="flex items-center gap-[9px] pt-[21px]">
            <span className="flex h-[30px] w-[280px] items-center gap-2 rounded-lg border border-[#eeeff1] bg-white px-[11px] text-[13px] text-[#9ca3af]">
              <Search className="size-[13px]" strokeWidth={2} />
              Search by name or role
            </span>
            <span className="flex h-[34px] items-center gap-[5.6px] rounded-lg border border-[#eeeff1] bg-white px-[9.4px] text-[13px]">
              <Monitor className="size-[14px] text-[#6b7280]" strokeWidth={1.8} />
              All computers
              <ChevronDown className="size-[13px] text-[#9ca3af]" strokeWidth={2} />
            </span>
            <span className="ml-auto flex items-center gap-[7.5px] text-[13px] font-medium text-[#6b7280]">
              Access
              <span className="h-[18px] w-8 rounded-full bg-[#e5e7eb] p-0.5">
                <span className="block size-[14px] rounded-full bg-white shadow-sm" />
              </span>
            </span>
          </div>

          {/* the table */}
          <div className={cn(COLS, "mt-[13px] h-[31px] items-center text-[12px] font-medium")}>
            <Th>Agent</Th>
            <Th>Role</Th>
            <Th>Computer</Th>
            <Th>Model</Th>
            <Th sorted>Last active</Th>
            <span />
          </div>
          {rows.map((r) => (
            <div key={r.name} className={cn(COLS, "h-[38px] items-center border-t border-[#f1f2f4]")}>
              <span className="flex items-center gap-[9px] px-[15px]">
                <Face name={r.name} size={24} />
                <span className="text-[15px] font-semibold">{r.name}</span>
              </span>
              <span className="truncate px-[15px] text-[13px] text-[#6b7280]">{r.role}</span>
              <span className="flex items-center gap-[7px] px-[15px] text-[13px] text-[#6b7280]">
                <span className={cn("size-1.5 shrink-0 rounded-full", r.offline ? "bg-[#d1d5db]" : "bg-[#3daa7c]")} />
                {r.computer}
              </span>
              <span className="px-[15px]">
                <span className="inline-flex rounded-full bg-[#111827]/5 px-[9.4px] py-[3.75px] text-[12px] leading-4 text-[#6b7280]">
                  {r.model}
                </span>
              </span>
              <span className={cn("px-[15px] text-[13px]", r.active === "now" ? "font-medium text-[#3daa7c]" : "text-[#9ca3af]")}>
                {r.active}
              </span>
              <span className="flex justify-end pr-[5px] text-[#9ca3af]">
                <EllipsisVertical className="size-4" strokeWidth={2} />
              </span>
            </div>
          ))}
        </div>
      </section>
    </AppCanvas>
  );
}

/**
 * The Agents page in a glassy bezel, sized to run off the card's right and
 * bottom edges like a cropped screenshot. The card's own overflow does the
 * cropping; only the top-left corner shows round.
 */
export function CtaShot() {
  return (
    <div className="w-[640px] rounded-[18px] bg-white/15 p-1.5 shadow-[0_40px_90px_-24px_rgb(28_16_8/0.6)] ring-1 ring-white/30 ring-inset backdrop-blur-sm sm:w-[760px] md:w-[1000px] lg:w-[800px]">
      <div className="overflow-hidden rounded-xl ring-1 ring-black/5">
        <Scaled width={1040} height={660} min={0.68}>
          <AgentsPage />
        </Scaled>
      </div>
    </div>
  );
}

"use client";

import Image from "next/image";
import { useLayoutEffect, useRef, type ReactNode } from "react";
import {
  AtSign,
  Bold,
  Bookmark,
  Braces,
  ChevronDown,
  Code,
  Ellipsis,
  Italic,
  Link as LinkIcon,
  List,
  ListOrdered,
  MessageSquare,
  Mic,
  Plus,
  Quote,
  Search,
  Send,
  Smile,
  Strikethrough,
  Users,
} from "lucide-react";
import { cn } from "@/lib/cn";
import { LogoMark } from "@/components/site/logo";
import { people } from "@/components/ui/photo-data";
import {
  AgentsIcon,
  AlertsIcon,
  BotIcon,
  ChannelsIcon,
  ChatIcon,
  HashIcon,
  HomeIcon,
  HumansIcon,
  SessionIcon,
  SettingsIcon,
  TasksIcon,
} from "./icons";

/*
 * The Cyborg app as it ships (app.cyborg7.com, light theme), for the v7
 * mockups. Every size and color here was read off the live app: Inter at
 * 15px, a #f0f1f3 canvas with the search bar and the icon rail, a white card
 * holding a #fbfbfb sidebar and the channel, round 36px avatars, the gray
 * "Agent" pill, day pills on a hairline, and the composer with its
 * formatting bar. A mockup is drawn at desktop size and zoomed as a whole to
 * fit its frame (see Scaled), so the proportions stay those of the real app.
 */

/* scaling ------------------------------------------------------------ */

/**
 * Lays its children out at a fixed desktop size and zooms them to the width
 * it gets, like a screenshot. Below `min` it stops shrinking and crops
 * instead, so text stays legible on phones. When that crop is at least
 * `cropFrom` px (the rail and sidebar), it starts there, so a phone sees the
 * conversation rather than the sidebar.
 */
export function Scaled({
  width,
  height,
  min = 0.5,
  cropFrom = 0,
  children,
  className,
}: {
  width: number;
  height: number;
  min?: number;
  cropFrom?: number;
  children: ReactNode;
  className?: string;
}) {
  const box = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const b = box.current;
    const i = inner.current;
    if (!b || !i) return;
    const fit = () => {
      const z = Math.max(min, Math.min(1, b.clientWidth / width));
      const hidden = Math.max(0, width - b.clientWidth / z);
      i.style.zoom = String(z);
      // only skip the sidebar when the crop would reach into the conversation; a small crop comes off the right
      i.style.transform = hidden >= cropFrom && cropFrom ? `translateX(${-cropFrom}px)` : "";
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(b);
    return () => ro.disconnect();
  }, [width, min, cropFrom]);

  return (
    <div ref={box} className={cn("overflow-hidden", className)}>
      <div ref={inner} style={{ width, height, zoom: 0.78 }}>
        {children}
      </div>
    </div>
  );
}

/* people ------------------------------------------------------------- */

const portraits = new Set<string>(people);

/** Everyone is round in the app; the "Agent" pill tells agents apart. */
export function Face({ name, size = 36, presence, className }: { name: string; size?: number; presence?: "on" | "busy" | "off"; className?: string }) {
  return (
    <span className={cn("relative inline-block shrink-0", className)} style={{ width: size, height: size }}>
      <span className="block size-full overflow-hidden rounded-full bg-[#e5e7eb]">
        {portraits.has(name) ? (
          <Image src={`/people/${name}.webp`} alt="" width={size} height={size} unoptimized className="size-full object-cover" />
        ) : (
          <span className="grid size-full place-items-center bg-[#4F46E5] text-[10px] font-bold text-white">{name[0]}</span>
        )}
      </span>
      {presence ? (
        <span
          className={cn(
            "absolute -right-0.5 -bottom-0.5 size-2 rounded-full border-[1.5px] border-white",
            presence === "on" && "bg-[#3daa7c]",
            presence === "busy" && "animate-pulse bg-[#3daa7c]",
            presence === "off" && "bg-[#6b7280]",
          )}
        />
      ) : null}
    </span>
  );
}

export function AgentPill() {
  return (
    <span className="inline-flex items-center rounded-full border border-[#e4e4e7] bg-[#f4f4f5] px-2 py-[2px] text-[11px] leading-[11px] font-medium text-[#71717a]">
      Agent
    </span>
  );
}

export function Mention({ children }: { children: ReactNode }) {
  return <span className="rounded-[3px] bg-[rgba(29,155,209,0.07)] px-[2px] font-medium text-[#1264a3]">{children}</span>;
}

export function Ref({ children }: { children: ReactNode }) {
  return <span className="text-[#3b82f6]">{children}</span>;
}

/* chat --------------------------------------------------------------- */

export function Message({
  who,
  agent,
  time,
  children,
  className,
}: {
  who: string;
  agent?: boolean;
  time: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex items-start gap-[11px] px-5 py-px", className)}>
      <Face name={who} />
      <div className="min-w-0 flex-1">
        <p className="flex items-baseline gap-2 leading-[22px]">
          <span className="text-[15px] font-bold text-[#111827]">{who}</span>
          {agent ? <AgentPill /> : null}
          <span className="ml-0.5 text-[12px] text-[#6b7280]">{time}</span>
        </p>
        <div className="text-[15px] leading-[1.45] text-[#111827]">{children}</div>
      </div>
    </div>
  );
}

export function DayDivider({ label }: { label: string }) {
  return (
    <div className="relative my-4 flex justify-center px-5">
      <span aria-hidden className="absolute inset-x-5 top-1/2 h-px bg-[#e5e7eb]" />
      <span className="relative inline-flex h-[24px] items-center gap-1 rounded-full border border-[#e5e7eb] bg-white px-3 text-[13px] font-semibold text-[#111827]">
        {label} <ChevronDown className="size-3" strokeWidth={2.5} />
      </span>
    </div>
  );
}

export function Typing({ who, verb = "is typing" }: { who: string; verb?: string }) {
  return (
    <div className="flex h-6 items-center gap-2 px-5 text-[13px] text-[#6b7280]">
      <span className="flex gap-[3px]" aria-hidden>
        {[0, 1, 2].map((d) => (
          <span key={d} className="size-[5px] animate-pulse rounded-full bg-[#6b7280]" style={{ animationDelay: `${d * 200}ms` }} />
        ))}
      </span>
      <span>
        <span className="font-semibold">{who}</span> {verb}...
      </span>
    </div>
  );
}

export function Composer({ placeholder, draft }: { placeholder: string; draft?: ReactNode }) {
  const tool = (I: typeof Bold, k: string) => (
    <span key={k} className="grid size-[26px] place-items-center rounded text-[#6b7280]">
      <I className="size-[14px]" strokeWidth={2} />
    </span>
  );
  return (
    <div className="shrink-0 px-[11px] pt-1.5 pb-2">
      <div className="rounded-[10px] border border-[#6b7280] bg-[#fbfbfb]">
        <div className="flex items-center gap-px border-b border-[#f4f5f6] px-1.5 py-1">
          {tool(Bold, "b")}
          {tool(Italic, "i")}
          {tool(Strikethrough, "s")}
          <span className="mx-1 h-4 w-px bg-[#eeeff1]" />
          {tool(LinkIcon, "l")}
          {tool(ListOrdered, "ol")}
          {tool(List, "ul")}
          {tool(Quote, "q")}
          <span className="mx-1 h-4 w-px bg-[#eeeff1]" />
          {tool(Code, "c")}
          {tool(Braces, "cb")}
        </div>
        <div className="min-h-[36px] px-3 pt-2 text-[15px] leading-[1.45]">
          {draft ?? <span className="text-[#9ca3af]">{placeholder}</span>}
        </div>
        <div className="flex items-center gap-1 px-2 pb-1.5">
          {[Plus, Smile, AtSign, Mic].map((I, i) => (
            <span key={i} className="grid size-7 place-items-center text-[#6b7280]">
              <I className="size-4" strokeWidth={1.8} />
            </span>
          ))}
          <span
            className={cn(
              "ml-auto grid h-[26px] w-[30px] place-items-center rounded-lg transition-colors",
              draft ? "bg-[#3364dd] text-white" : "bg-[#e5e7eb] text-[#9ca3af]",
            )}
          >
            <Send className="size-[14px]" strokeWidth={2} />
          </span>
        </div>
      </div>
    </div>
  );
}

/* shell -------------------------------------------------------------- */

/* the app's own rail icons (assets/icons), all at 19px as in the app */
const railItems = [
  { label: "Home", icon: <HomeIcon /> },
  { label: "Chat", icon: <ChatIcon /> },
  { label: "Agents", icon: <AgentsIcon /> },
  { label: "Tasks", icon: <TasksIcon /> },
  { label: "Alerts", icon: <AlertsIcon /> },
];

function RailButton({ label, icon, active }: { label: string; icon: ReactNode; active?: boolean }) {
  return (
    <span className="flex flex-col items-center gap-1 py-[7px]">
      <span className={cn("grid size-[34px] place-items-center rounded-[10px] text-[#111827]", active && "bg-black/8")}>{icon}</span>
      <span className={cn("text-[11px] leading-3 font-bold", active ? "text-[#111827]" : "text-[#6b7280]")}>{label}</span>
    </span>
  );
}

/**
 * The window: the search bar across the top, the icon rail, and the white
 * card the sidebar and the content sit in.
 */
export function AppCanvas({ active = "Chat", me = "Maya", children }: { active?: string; me?: string; children: ReactNode }) {
  return (
    <div className="flex size-full flex-col bg-[#f0f1f3] text-left font-sans text-[15px] text-[#111827] antialiased">
      <div className="flex h-[34px] shrink-0 items-center justify-center">
        <div className="flex h-[22px] w-[490px] items-center gap-2 rounded-md bg-[#e4e5e8] px-2 text-[13px] text-[#6b7280]">
          <Search className="size-[13px]" strokeWidth={2} />
          Search
          <span className="ml-auto font-mono text-[10px] text-[#9ca3af]">Ctrl+K</span>
        </div>
      </div>
      <div className="flex min-h-0 flex-1">
        <nav aria-hidden className="flex w-[54px] shrink-0 flex-col items-center pb-2">
          <span className="mb-2 grid size-[32px] place-items-center rounded-[9px] bg-[#111] text-white">
            <LogoMark className="h-[19px]" />
          </span>
          {railItems.map((r) => (
            <RailButton key={r.label} {...r} active={r.label === active} />
          ))}
          <div className="mt-auto flex flex-col items-center gap-2">
            <RailButton label="Settings" icon={<SettingsIcon />} />
            <Face name={me} size={30} presence="on" />
          </div>
        </nav>
        <div className="mr-1 mb-1 flex min-w-0 flex-1 overflow-hidden rounded-[10px] border border-[#e5e7eb] bg-white">{children}</div>
      </div>
    </div>
  );
}

/* sidebar ------------------------------------------------------------ */

export function Sidebar({ workspace, width = 260, children }: { workspace: string; width?: number; children: ReactNode }) {
  return (
    <aside className="flex shrink-0 flex-col overflow-hidden border-r border-[#e5e7eb] bg-[#fbfbfb]" style={{ width }}>
      {/* spacing as measured in the app: header, New session, Threads and Saved, the hairline, then the sections */}
      <div className="mx-2 mt-2 flex h-[30px] shrink-0 items-center">
        <span className="inline-flex items-center gap-[5.6px] px-[5.6px] text-[16px] font-bold">
          {workspace} <ChevronDown className="size-[14px]" strokeWidth={2.5} />
        </span>
        <Plus className="mr-[7px] ml-auto size-[18px] text-[#111827]" strokeWidth={2} />
      </div>
      <div className="mx-[13px] mt-[7px] flex h-[30px] shrink-0 items-center gap-[7.5px] rounded-[10px] border border-[#eeeff1] bg-[#eaeaea] px-[9px] text-[14px] font-semibold">
        <SessionIcon />
        New session
      </div>
      <div className="mt-5 shrink-0 px-2">
        <SideRow icon={<MessageSquare className="size-[15px]" strokeWidth={1.8} />} label="Threads" />
        <SideRow icon={<Bookmark className="size-[15px]" strokeWidth={1.8} />} label="Saved" />
      </div>
      <div className="mx-[15px] mt-[7px] mb-2 h-px shrink-0 bg-black/12" />
      <div className="min-h-0 flex-1 overflow-hidden px-2">{children}</div>
    </aside>
  );
}

function SideRow({ icon, label }: { icon: ReactNode; label: string }) {
  return (
    <div className="flex h-[28px] items-center gap-2 rounded-lg px-2 text-[14px] text-[#4a494a]">
      <span className="grid w-5 shrink-0 place-items-center">{icon}</span>
      {label}
    </div>
  );
}

export const sectionIcons = {
  channels: <ChannelsIcon />,
  agents: <BotIcon />,
  humans: <HumansIcon />,
  sessions: <SessionIcon size={14} strokeWidth={1.8} />,
};

export function SideSection({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <div className="mb-2">
      <div className="flex h-[28px] items-center gap-2 px-2 text-[14px] font-semibold text-[#4a494a]">
        <span className="grid w-5 shrink-0 place-items-center">{icon}</span>
        {label}
        <Plus className="mr-[13px] ml-auto size-[14px] text-[#9ca3af]" strokeWidth={2} />
      </div>
      {children}
    </div>
  );
}

export function ChannelRow({ name, active, unread }: { name: string; active?: boolean; unread?: string }) {
  return (
    <div
      className={cn(
        "flex h-[28px] items-center gap-2 rounded-lg pr-[9px] pl-[28px] text-[14px]",
        active ? "bg-black/10 font-semibold text-[#111827]" : unread ? "font-semibold text-[#111827]" : "text-[#6b6e75]",
      )}
    >
      <span className="grid w-5 shrink-0 place-items-center">
        <HashIcon className={active || unread ? "text-[#111827]" : "text-[#9ca3af]"} />
      </span>
      {name}
      {unread ? (
        <span className="ml-auto inline-grid h-[18px] min-w-[18px] place-items-center rounded-full bg-[#e01e5a] px-1 text-[10px] font-bold text-white">
          {unread}
        </span>
      ) : null}
    </div>
  );
}

export function PersonRow({
  name,
  hint,
  you,
  busy,
  active,
  tag,
}: {
  name: string;
  hint?: string;
  you?: boolean;
  busy?: boolean;
  active?: boolean;
  tag?: ReactNode;
}) {
  return (
    <div
      className={cn(
        "flex h-[28px] items-center gap-2 rounded-lg pr-[9px] pl-[28px] text-[14px]",
        active ? "bg-black/10 font-semibold text-[#111827]" : "text-[#6b6e75]",
      )}
    >
      <Face name={name} size={20} presence={busy ? "busy" : "on"} />
      <span className="truncate">
        {name}
        {you ? " (you)" : ""}
      </span>
      {tag ?? (hint ? <span className="ml-auto text-[12px] text-[#6b7280]">{hint}</span> : null)}
    </div>
  );
}

/* channel header ----------------------------------------------------- */

export function ChannelHeader({ name, topic, members, right }: { name: string; topic?: string; members: number; right?: ReactNode }) {
  return (
    <header className="flex h-[52px] shrink-0 items-center gap-2 border-b border-[#eeeff1] px-[15px]">
      <span className="text-[18px] text-[#6b7280]">#</span>
      <span className="text-[18px] font-bold">{name}</span>
      {topic ? <span className="ml-2 min-w-0 truncate text-[13px] text-[#6b7280]">{topic}</span> : null}
      <div className="ml-auto flex shrink-0 items-center gap-4 text-[#9ca3af]">
        {right}
        <Search className="size-[15px]" strokeWidth={2} />
        <Ellipsis className="size-[15px]" strokeWidth={2} />
        <span className="h-4 w-px bg-[#e5e7eb]" />
        <span className="inline-flex items-center gap-1 text-[13px]">
          <Users className="size-[15px]" strokeWidth={2} />
          {members}
        </span>
      </div>
    </header>
  );
}

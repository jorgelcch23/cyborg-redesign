import { Cpu, Laptop, Server, Cloud } from "lucide-react";
import { cn } from "@/lib/cn";
import { AgentAvatar, StatusDot } from "@/components/ui/people";

export function MachineListFigure() {
  const machines = [
    { name: "Ana's MacBook Pro", yours: true, cpu: 22, queue: 0, hb: 3 },
    { name: "Mac Ultra", cpu: 6, queue: 2, hb: 2 },
    { name: "Mac-mini-2", cpu: 61, queue: 5, hb: 4 },
  ];
  return (
    <ul className="space-y-1.5">
      {machines.map((m) => (
        <li key={m.name} className="rounded-lg bg-white p-2.5 shadow-card">
          <div className="flex items-center gap-2">
            <StatusDot tone="green" />
            <span className="truncate font-mono text-[11.5px] font-medium text-ink">{m.name}</span>
            {m.yours ? (
              <span className="rounded bg-ink px-1 font-mono text-[9px] tracking-wide text-white">YOURS</span>
            ) : null}
          </div>
          <div className="mt-1.5 flex items-center gap-2 font-mono text-[10px] text-ink-3">
            <span className="h-1 w-14 overflow-hidden rounded-full bg-sand-3">
              <span className="block h-full rounded-full bg-blue-data" style={{ width: `${m.cpu}%` }} />
            </span>
            CPU {m.cpu}% · queue {m.queue} · {m.hb}s
          </div>
        </li>
      ))}
    </ul>
  );
}

/** Uptime-style bars for a shared workspace machine. */
export function WorkspaceMachineFigure() {
  const bars = Array.from({ length: 36 }, (_, i) => i);
  const rows = [
    { name: "Mac-mini-1", label: "Agent hours", since: "Since Oct 1", start: 6 },
    { name: "NVIDIA DGX", label: "Agent hours", since: "Since Oct 20", start: 18 },
  ];
  return (
    <div className="space-y-4 rounded-lg bg-white p-3.5 shadow-card">
      {rows.map((r) => (
        <div key={r.name}>
          <div className="flex items-center justify-between text-xs">
            <span className="font-mono font-medium text-ink">{r.name}</span>
            <span className="text-ink-3">24/7</span>
          </div>
          <div className="mt-2 flex h-6 gap-[3px]" aria-hidden>
            {bars.map((b) => (
              <span
                key={b}
                className={cn("flex-1 rounded-[2px]", b < r.start ? "bg-sand-3" : "bg-green-data/80")}
                style={b >= r.start ? { opacity: 0.55 + ((b * 7) % 10) / 22 } : undefined}
              />
            ))}
          </div>
          <div className="mt-1 text-[10px] text-ink-3">{r.since}</div>
        </div>
      ))}
    </div>
  );
}

export function BorrowApprovalFigure() {
  return (
    <div className="space-y-2">
      <div className="rounded-lg bg-white p-3 shadow-card">
        <div className="flex items-center gap-2 text-xs">
          <AgentAvatar name="Nova" size="sm" />
          <span className="text-ink-2">
            <span className="font-medium text-ink">Rick</span> wants to run <span className="font-medium text-ink">Nova</span> here
          </span>
        </div>
        <p className="mt-1.5 font-mono text-[10px] text-ink-3">Ana&apos;s MacBook Pro · owner approval</p>
        <div className="mt-2.5 flex gap-1.5">
          <span className="h-6 flex-1 rounded-full bg-white text-center text-[11px] leading-6 font-medium text-ink ring-1 ring-line-2 ring-inset">
            Deny
          </span>
          <span className="h-6 flex-1 rounded-full bg-ink text-center text-[11px] leading-6 font-medium text-white">Approve</span>
        </div>
      </div>
      <div className="rounded-lg bg-white/70 p-2.5 text-[11px] text-ink-3 shadow-card">
        Only a machine’s owner can give anyone access to it.
      </div>
    </div>
  );
}

/** Figure 3 from the essay: every machine becomes a place where agents work. */
export function ComputeFleetFigure() {
  const machines = [
    { label: "Laptop", icon: Laptop, agents: ["Juno", "Iris", "Rick"] },
    { label: "Server", icon: Server, agents: ["Juno", "Iris", "Nova"] },
    { label: "GPU", icon: Cpu, agents: ["Nova", "Apex", "Iris"] },
    { label: "Cloud", icon: Cloud, agents: ["Iris", "Juno", "Rick"] },
  ];
  return (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
      {machines.map((m) => (
        <div key={m.label} className="rounded-lg bg-white p-3 shadow-card">
          <div className="flex items-center gap-1.5 font-mono text-[10px] tracking-[0.08em] text-ink-3 uppercase">
            <m.icon className="size-3" /> {m.label}
          </div>
          <div className="mt-2.5 flex gap-1">
            {m.agents.map((a, i) => (
              <AgentAvatar key={i} name={a} size="sm" />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

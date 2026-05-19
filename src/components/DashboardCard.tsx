import { ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";

interface DashboardCardProps {
  title: string;
  url: string;
  desc: string;
}

export function DashboardCard({ title, url, desc }: DashboardCardProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "group relative overflow-hidden rounded-xl border p-4 transition-all duration-300",
        "border-transparent bg-zinc-900/10",
        "hover:border-emerald-500/30 hover:shadow-[0_0_12px_rgba(16,185,129,0.06)]",
        "active:bg-zinc-800/20 active:scale-[0.98]",
        "flex items-center gap-3"
      )}
    >
      {/* Glow effect on hover */}
      <div className="pointer-events-none absolute -inset-px rounded-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-emerald-500/5 via-emerald-500/10 to-emerald-500/5" />
      </div>

      {/* Content */}
      <div className="relative min-w-0 flex-1">
        <h3 className="truncate text-sm font-semibold text-zinc-100">
          {title}
        </h3>
        <p className="truncate text-xs text-zinc-500">{desc}</p>
      </div>

      {/* Arrow indicator */}
      <ExternalLink className="relative size-4 shrink-0 text-zinc-600 transition-colors group-hover:text-emerald-500" />
    </a>
  );
}

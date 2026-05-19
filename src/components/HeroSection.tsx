import { Crosshair } from "lucide-react";

interface HeroSectionProps {
  systemName: string;
  subtitle: string;
}

export function HeroSection({ systemName, subtitle }: HeroSectionProps) {
  return (
    <header>
      <div className="flex items-center gap-3">
        <div className="flex size-10 items-center justify-center rounded-xl bg-emerald-500/10">
          <Crosshair className="size-5 text-emerald-500" />
        </div>
        <div>
          <h1 className="text-lg font-bold tracking-tight text-zinc-100">
            {systemName}
          </h1>
          <p className="text-xs text-zinc-600">{subtitle}</p>
        </div>
      </div>
    </header>
  );
}

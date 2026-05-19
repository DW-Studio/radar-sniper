import { DashboardCard } from "./DashboardCard";

interface Item {
  title: string;
  url: string;
  desc: string;
}

interface CardGroupProps {
  title: string;
  subtitle: string;
  items: Item[];
}

export function CardGroup({ title, subtitle, items }: CardGroupProps) {
  return (
    <section className="flex flex-col gap-4">
      {/* Group Header — Chinese title only */}
      <div className="flex items-center gap-3 px-1">
        <div className="min-w-0 flex-1">
          <h2 className="text-sm font-semibold tracking-tight text-zinc-100">
            {title}
          </h2>
          <p className="truncate text-xs text-zinc-600">{subtitle}</p>
        </div>
      </div>

      {/* Cards — single column stack */}
      <div className="flex flex-col gap-2">
        {items.map((item) => (
          <DashboardCard
            key={item.url}
            title={item.title}
            url={item.url}
            desc={item.desc}
          />
        ))}
      </div>
    </section>
  );
}

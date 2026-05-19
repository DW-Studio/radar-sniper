import { HeroSection } from "@/components/HeroSection";
import { CardGroup } from "@/components/CardGroup";
import config from "@/data/config.json";

export default function Home() {
  const { Pain_Points, Reverse_Engineering, Launchpad } = config;

  const sections = [Pain_Points, Reverse_Engineering, Launchpad];

  return (
    <div className="mx-auto flex min-h-dvh max-w-xl flex-col gap-8 bg-[#0a0a0a] px-4 py-4 md:px-6 md:py-6">
      {/* Hero Section — minimal title only */}
      <div className="mb-2">
        <HeroSection
          systemName="独立开发雷达 v1.0"
          subtitle="只看真实的痛点、架构与反馈。"
        />
      </div>

      {/* Vertical Pipeline — sections stacked vertically */}
      <main className="flex flex-col gap-10">
        {sections.map((section) => (
          <CardGroup
            key={section.title}
            title={section.title}
            subtitle={section.subtitle}
            items={section.items}
          />
        ))}
      </main>

      {/* Footer */}
      <footer className="pt-2 text-center text-xs text-zinc-800">
        独立开发雷达 v1.0 · 只看真实的痛点、架构与反馈。
      </footer>
    </div>
  );
}

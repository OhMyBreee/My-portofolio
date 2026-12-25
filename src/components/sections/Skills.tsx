import { Brain, Code2, Database, Globe, PenTool } from "lucide-react";
import { BlurFade } from "@/components/motion/BlurFade";
import { StaggerItem, StaggerList } from "@/components/motion/Stagger";
import { VelocityMarquee } from "@/components/motion/VelocityMarquee";
import { Section } from "@/components/ui/primitives";
import { site } from "@/content/site";

const icons = [Brain, Globe, Database, Code2, PenTool];

export function Skills() {
  const all = site.skills.flatMap((group) => group.items);
  return (
    <Section id="skills" kicker="04 — Toolbox" title="Skills" className="overflow-hidden">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {site.skills.map((group, i) => {
          const Icon = icons[i % icons.length];
          return (
            <BlurFade
              key={group.name}
              delay={i * 0.08}
              className={i === 1 ? "lg:col-span-2" : undefined}
            >
              <div className="spotlight-card group relative h-full rounded-lg border border-white/10 bg-neutral-900/50 p-6 transition-transform duration-300 hover:-translate-y-1">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-500/15 text-orange-400 transition-transform duration-300 group-hover:rotate-[-8deg] group-hover:scale-110">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <h3 className="font-semibold text-white">{group.name}</h3>
                </div>
                <StaggerList label={group.name} className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <StaggerItem
                      key={item}
                      className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 text-neutral-200 transition-colors hover:border-orange-400/60 hover:text-orange-200"
                    >
                      {item}
                    </StaggerItem>
                  ))}
                </StaggerList>
              </div>
            </BlurFade>
          );
        })}
      </div>
      <VelocityMarquee
        items={all}
        className="hero-name-outline mt-16 select-none text-5xl font-black uppercase tracking-tight text-transparent sm:text-7xl"
      />
    </Section>
  );
}

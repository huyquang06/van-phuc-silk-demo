import { Separator } from "@/components/ui/separator";
import { HERITAGE_PILLARS, HERITAGE_STATEMENT } from "@/data/home-content";

export function HeritageStorySection() {
  return (
    <section
      id="heritage-story"
      className="border-t border-border bg-background py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-muted-foreground lg:sticky lg:top-24">
              {HERITAGE_STATEMENT.sectionLabel}
            </p>
          </div>

          <div className="space-y-10 lg:col-span-8">
            <h2 className="text-2xl font-semibold leading-snug tracking-[0.02em] text-foreground sm:text-3xl lg:text-4xl">
              {HERITAGE_STATEMENT.heading}
            </h2>

            <div className="grid gap-6 text-sm font-medium leading-relaxed text-muted-foreground sm:grid-cols-2">
              {HERITAGE_STATEMENT.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-6 border-y border-border py-8">
              {HERITAGE_STATEMENT.metrics.map((metric) => (
                <div key={metric.label} className="space-y-1.5">
                  <p className="text-3xl font-bold tracking-[0.03em] text-foreground sm:text-4xl">
                    {metric.value}
                  </p>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="grid gap-8 pt-2 sm:grid-cols-3">
              {HERITAGE_PILLARS.map((pillar) => (
                <div key={pillar.index} className="space-y-3">
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">
                    {pillar.index}
                  </span>
                  <Separator />
                  <h3 className="text-sm font-bold uppercase tracking-[0.12em] text-foreground">
                    {pillar.title}
                  </h3>
                  <p className="text-sm font-medium leading-relaxed text-muted-foreground">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

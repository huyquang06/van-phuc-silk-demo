import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { FEATURED_CATEGORY_HIGHLIGHTS } from "@/data/home-content";

export function FeaturedCollectionsSection() {
  return (
    <section className="border-t border-border bg-card py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-4 pb-12 sm:flex-row sm:items-end">
          <div className="space-y-3">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-muted-foreground">
              DANH MỤC TIÊU BIỂU
            </p>
            <h2 className="text-3xl font-bold uppercase tracking-[0.05em] text-foreground sm:text-4xl">
              Từ khung cửi đến đời sống hôm nay
            </h2>
          </div>

          <Link
            to="/products"
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-foreground underline underline-offset-8 transition-opacity hover:opacity-70"
          >
            Xem toàn bộ sản phẩm
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {FEATURED_CATEGORY_HIGHLIGHTS.map((item) => (
            <Link
              key={item.slug}
              to={`/products?category=${item.slug}`}
              className="group block space-y-4"
            >
              <div
                className="relative flex h-72 items-end overflow-hidden p-6 text-white transition-transform duration-500 group-hover:scale-[1.01]"
                style={{ background: item.surfaceGradient }}
              >
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/85">
                  {item.kicker}
                </span>
              </div>

              <div className="flex items-start justify-between gap-4 pt-1">
                <div className="space-y-1.5">
                  <h3 className="text-lg font-bold uppercase tracking-[0.08em] text-foreground group-hover:underline underline-offset-4">
                    {item.title}
                  </h3>
                  <p className="max-w-md text-sm font-medium leading-relaxed text-muted-foreground">
                    {item.summary}
                  </p>
                </div>
                <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

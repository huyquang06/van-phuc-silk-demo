import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CraftsmanshipBanner() {
  return (
    <section className="mx-auto max-w-7xl px-6 pt-20 lg:px-10 lg:pt-28">
      <div className="grid items-center gap-8 border border-border bg-foreground p-10 text-background sm:p-14 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-8">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-background/70">
            VẠN PHÚC SILK • COLLECTION
          </p>
          <h2 className="text-2xl font-bold uppercase leading-snug tracking-[0.05em] sm:text-3xl">
            Tìm tấm lụa phù hợp nhất cho trang phục, quà tặng và không gian của bạn.
          </h2>
        </div>

        <div className="lg:col-span-4 lg:flex lg:justify-end">
          <Link to="/products">
            <Button
              variant="secondary"
              className="h-12 rounded-none px-8 text-xs font-bold uppercase tracking-[0.18em]"
            >
              Vào trang sản phẩm
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}

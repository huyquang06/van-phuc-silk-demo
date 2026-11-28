import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

const NAVIGATION_ITEMS = [
  { to: "/", label: "Trang chủ" },
  { to: "/products", label: "Sản phẩm" },
];

export function SiteHeader() {
  const { pathname } = useLocation();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-10">
        <Link
          to="/"
          className="text-sm font-bold uppercase tracking-[0.24em] text-foreground transition-opacity hover:opacity-75"
        >
          VẠN PHÚC SILK
        </Link>

        <nav aria-label="Điều hướng chính" className="flex items-center gap-8">
          {NAVIGATION_ITEMS.map((item) => {
            const isActive =
              item.to === "/"
                ? pathname === "/"
                : pathname.startsWith(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={cn(
                  "text-xs font-semibold uppercase tracking-[0.18em] transition-colors",
                  isActive
                    ? "text-foreground underline underline-offset-8 decoration-2"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {item.label}
              </Link>
            );
          })}

          <Link
            to="/products"
            className="hidden items-center gap-1 text-xs font-semibold uppercase tracking-[0.16em] text-foreground transition-opacity hover:opacity-70 sm:inline-flex"
          >
            Bộ sưu tập
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </nav>
      </div>
    </header>
  );
}

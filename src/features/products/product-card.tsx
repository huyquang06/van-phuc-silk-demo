import { useState } from "react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { formatCurrencyVnd } from "@/lib/format";
import { Product } from "@/types/product";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const [selectedColorIndex, setSelectedColorIndex] = useState(0);
  const activeColor = product.colors[selectedColorIndex] ?? product.colors[0];

  return (
    <article className="group flex flex-col">
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-card">
        <div
          className="flex h-full w-full flex-col justify-between p-5 transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          style={{ background: activeColor.surfaceGradient }}
        >
          <div className="flex items-start justify-between gap-2">
            {product.badge ? (
              <Badge
                variant="secondary"
                className="rounded-none bg-background/95 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-foreground backdrop-blur-xs"
              >
                {product.badge}
              </Badge>
            ) : (
              <span />
            )}

            <span className="bg-black/35 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-xs">
              {product.dimensions}
            </span>
          </div>

          <div className="flex items-end justify-between text-white">
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/85">
              {product.artisanWorkshop}
            </span>
            <button
              type="button"
              onClick={() =>
                toast.success(`Đã chọn "${product.name} (${activeColor.name})"`, {
                  description: `${formatCurrencyVnd(product.price)} ${product.unitLabel} • ${product.artisanWorkshop}`,
                })
              }
              className="translate-y-2 bg-background px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.16em] text-foreground opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 hover:bg-background/90"
            >
              Chọn nhanh
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between space-y-3 pt-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5" role="group" aria-label="Chọn màu sắc">
              {product.colors.map((color, index) => {
                const isSelected = index === selectedColorIndex;
                return (
                  <button
                    key={color.id}
                    type="button"
                    title={color.name}
                    aria-label={`Màu ${color.name}`}
                    onClick={() => setSelectedColorIndex(index)}
                    className={`h-4 w-4 rounded-full border transition-all ${
                      isSelected
                        ? "scale-110 border-foreground ring-1 ring-foreground ring-offset-2"
                        : "border-black/15 hover:scale-105"
                    }`}
                    style={{ backgroundColor: color.hex }}
                  />
                );
              })}
            </div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
              {product.colors.length} màu
            </span>
          </div>

          <div className="space-y-0.5">
            <h3 className="text-base font-bold tracking-[0.02em] text-foreground">
              {product.name}
            </h3>
            <p className="text-xs font-medium text-muted-foreground">
              {product.subtitle}
            </p>
          </div>
        </div>

        <div className="flex items-baseline justify-between border-t border-border/70 pt-2.5">
          <p className="text-sm font-bold tracking-[0.03em] text-foreground">
            {formatCurrencyVnd(product.price)}{" "}
            <span className="text-xs font-medium text-muted-foreground">
              {product.unitLabel}
            </span>
          </p>
          <span className="text-[11px] font-semibold text-muted-foreground">
            {activeColor.name}
          </span>
        </div>
      </div>
    </article>
  );
}

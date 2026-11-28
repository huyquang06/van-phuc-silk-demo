"use client";

import { X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { PRICE_RANGE_OPTIONS, PRODUCT_CATEGORIES } from "@/data/products";
import {
  CraftTechnique,
  PriceRangeKey,
  ProductCategorySlug,
  ProductFilterState,
  ProductSubcategorySlug,
} from "@/types/product";

interface ActiveFilterChipsProps {
  filters: ProductFilterState;
  onRemoveCategory: (slug: ProductCategorySlug) => void;
  onRemoveSubcategory: (slug: ProductSubcategorySlug) => void;
  onRemoveTechnique: (technique: CraftTechnique) => void;
  onRemoveColor: (colorName: string) => void;
  onRemovePriceRange: (key: PriceRangeKey) => void;
  onClearAll: () => void;
}

export function ActiveFilterChips({
  filters,
  onRemoveCategory,
  onRemoveSubcategory,
  onRemoveTechnique,
  onRemoveColor,
  onRemovePriceRange,
  onClearAll,
}: ActiveFilterChipsProps) {
  const chips: { id: string; label: string; onRemove: () => void }[] = [];

  for (const slug of filters.categories) {
    const category = PRODUCT_CATEGORIES.find((c) => c.slug === slug);
    if (category) {
      chips.push({
        id: `cat-${slug}`,
        label: category.label,
        onRemove: () => onRemoveCategory(slug),
      });
    }
  }

  for (const subSlug of filters.subcategories) {
    const sub = PRODUCT_CATEGORIES.flatMap((c) => c.subcategories).find(
      (s) => s.slug === subSlug
    );
    if (sub) {
      chips.push({
        id: `sub-${subSlug}`,
        label: sub.label,
        onRemove: () => onRemoveSubcategory(subSlug),
      });
    }
  }

  for (const technique of filters.techniques) {
    chips.push({
      id: `tech-${technique}`,
      label: technique,
      onRemove: () => onRemoveTechnique(technique),
    });
  }

  for (const colorName of filters.colorNames) {
    chips.push({
      id: `color-${colorName}`,
      label: `Màu: ${colorName}`,
      onRemove: () => onRemoveColor(colorName),
    });
  }

  for (const rangeKey of filters.priceRanges) {
    const range = PRICE_RANGE_OPTIONS.find((r) => r.key === rangeKey);
    if (range) {
      chips.push({
        id: `price-${rangeKey}`,
        label: range.label,
        onRemove: () => onRemovePriceRange(rangeKey),
      });
    }
  }

  if (chips.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-2 pt-4">
      <span className="text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
        Đang lọc:
      </span>
      {chips.map((chip) => (
        <Badge
          key={chip.id}
          variant="secondary"
          className="gap-1.5 rounded-none border border-border bg-secondary px-2.5 py-1 text-xs font-normal text-foreground"
        >
          {chip.label}
          <button
            type="button"
            onClick={chip.onRemove}
            aria-label={`Xóa bộ lọc ${chip.label}`}
            className="text-muted-foreground hover:text-foreground"
          >
            <X className="h-3 w-3" />
          </button>
        </Badge>
      ))}
      <button
        type="button"
        onClick={onClearAll}
        className="ml-1 text-xs uppercase tracking-[0.14em] text-foreground underline underline-offset-4 hover:opacity-70"
      >
        Xóa tất cả
      </button>
    </div>
  );
}

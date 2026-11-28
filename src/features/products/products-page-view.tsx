import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  PRICE_RANGE_OPTIONS,
  PRODUCT_CATEGORIES,
  PRODUCTS,
} from "@/data/products";
import { ActiveFilterChips } from "@/features/products/active-filter-chips";
import { ProductCard } from "@/features/products/product-card";
import { ProductFilterDrawer } from "@/features/products/product-filter-drawer";
import {
  CraftTechnique,
  PriceRangeKey,
  ProductCategorySlug,
  ProductFilterState,
  ProductSubcategorySlug,
  SortOption,
} from "@/types/product";

function toggleArrayItem<T>(items: T[], target: T): T[] {
  return items.includes(target)
    ? items.filter((item) => item !== target)
    : [...items, target];
}

function getInitialCategoryFromParam(
  param: string | null
): ProductCategorySlug[] {
  if (!param) return [];
  const exists = PRODUCT_CATEGORIES.some((c) => c.slug === param);
  return exists ? [param as ProductCategorySlug] : [];
}

export function ProductsPageView() {
  const [searchParams] = useSearchParams();
  const initialCategory = getInitialCategoryFromParam(
    searchParams.get("category")
  );

  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [filters, setFilters] = useState<ProductFilterState>({
    searchQuery: "",
    categories: initialCategory,
    subcategories: [],
    techniques: [],
    colorNames: [],
    priceRanges: [],
    sortBy: "featured",
  });

  const activeFilterCount =
    filters.categories.length +
    filters.subcategories.length +
    filters.techniques.length +
    filters.colorNames.length +
    filters.priceRanges.length;

  const filteredProducts = useMemo(() => {
    const normalizedQuery = filters.searchQuery.trim().toLowerCase();

    const matched = PRODUCTS.filter((product) => {
      if (normalizedQuery) {
        const searchable = [
          product.name,
          product.subtitle,
          product.subcategoryLabel,
          product.technique,
          product.artisanWorkshop,
        ]
          .join(" ")
          .toLowerCase();
        if (!searchable.includes(normalizedQuery)) return false;
      }

      if (
        filters.categories.length > 0 &&
        !filters.categories.includes(product.category)
      ) {
        return false;
      }

      if (
        filters.subcategories.length > 0 &&
        !filters.subcategories.includes(product.subcategory)
      ) {
        return false;
      }

      if (
        filters.techniques.length > 0 &&
        !filters.techniques.includes(product.technique)
      ) {
        return false;
      }

      if (filters.colorNames.length > 0) {
        const hasMatchingColor = product.colors.some((c) =>
          filters.colorNames.includes(c.name)
        );
        if (!hasMatchingColor) return false;
      }

      if (filters.priceRanges.length > 0) {
        const matchesAnyRange = filters.priceRanges.some((rangeKey) => {
          const range = PRICE_RANGE_OPTIONS.find((r) => r.key === rangeKey);
          return range ? range.matches(product.price) : false;
        });
        if (!matchesAnyRange) return false;
      }

      return true;
    });

    switch (filters.sortBy) {
      case "newest":
        return [...matched].sort(
          (a, b) => Number(Boolean(b.isNew)) - Number(Boolean(a.isNew))
        );
      case "price-asc":
        return [...matched].sort((a, b) => a.price - b.price);
      case "price-desc":
        return [...matched].sort((a, b) => b.price - a.price);
      case "featured":
      default:
        return [...matched].sort(
          (a, b) =>
            Number(Boolean(b.isFeatured)) - Number(Boolean(a.isFeatured))
        );
    }
  }, [filters]);

  const handleToggleCategory = (slug: ProductCategorySlug) => {
    setFilters((prev) => ({
      ...prev,
      categories: toggleArrayItem(prev.categories, slug),
    }));
  };

  const handleSelectQuickCategory = (slug: ProductCategorySlug | "all") => {
    setFilters((prev) => ({
      ...prev,
      categories: slug === "all" ? [] : [slug],
      subcategories: [],
    }));
  };

  const handleToggleSubcategory = (slug: ProductSubcategorySlug) => {
    setFilters((prev) => ({
      ...prev,
      subcategories: toggleArrayItem(prev.subcategories, slug),
    }));
  };

  const handleToggleTechnique = (technique: CraftTechnique) => {
    setFilters((prev) => ({
      ...prev,
      techniques: toggleArrayItem(prev.techniques, technique),
    }));
  };

  const handleToggleColor = (colorName: string) => {
    setFilters((prev) => ({
      ...prev,
      colorNames: toggleArrayItem(prev.colorNames, colorName),
    }));
  };

  const handleTogglePriceRange = (key: PriceRangeKey) => {
    setFilters((prev) => ({
      ...prev,
      priceRanges: toggleArrayItem(prev.priceRanges, key),
    }));
  };

  const handleChangeSort = (sortBy: SortOption) => {
    setFilters((prev) => ({ ...prev, sortBy }));
  };

  const handleResetFilters = () => {
    setFilters({
      searchQuery: "",
      categories: [],
      subcategories: [],
      techniques: [],
      colorNames: [],
      priceRanges: [],
      sortBy: "featured",
    });
  };

  return (
    <div className="mx-auto max-w-7xl px-6 py-10 lg:px-10 lg:py-14">
      <div className="space-y-3 pb-8">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground"
        >
          <Link to="/" className="hover:text-foreground">
            Trang chủ
          </Link>
          <span>/</span>
          <span className="text-foreground">Sản phẩm</span>
        </nav>

        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-1.5">
            <h1 className="text-3xl font-bold uppercase tracking-[0.06em] text-foreground sm:text-5xl">
              Tác Phẩm Lụa Vạn Phúc
            </h1>
            <p className="text-sm font-medium text-muted-foreground">
              {filteredProducts.length} sản phẩm • Tuyển chọn từ các hộ nghề
              truyền thống Vạn Phúc
            </p>
          </div>
        </div>
      </div>

      <div className="sticky top-16 z-30 -mx-6 border-y border-border bg-background/95 px-6 py-3.5 backdrop-blur-sm lg:-mx-10 lg:px-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => handleSelectQuickCategory("all")}
              className={`px-3.5 py-2 text-xs font-bold uppercase tracking-[0.14em] transition-colors ${
                filters.categories.length === 0
                  ? "bg-foreground text-background"
                  : "bg-secondary text-foreground hover:bg-accent"
              }`}
            >
              Tất cả
            </button>
            {PRODUCT_CATEGORIES.map((category) => {
              const isSelected =
                filters.categories.length === 1 &&
                filters.categories[0] === category.slug;
              return (
                <button
                  key={category.slug}
                  type="button"
                  onClick={() => handleSelectQuickCategory(category.slug)}
                  className={`px-3.5 py-2 text-xs font-bold uppercase tracking-[0.14em] transition-colors ${
                    isSelected
                      ? "bg-foreground text-background"
                      : "bg-secondary text-foreground hover:bg-accent"
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>

          <div className="flex w-full items-center gap-2.5 sm:w-auto">
            <div className="relative flex-1 sm:w-56">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={filters.searchQuery}
                onChange={(e) =>
                  setFilters((prev) => ({
                    ...prev,
                    searchQuery: e.target.value,
                  }))
                }
                placeholder="Tìm lụa vân, khăn, quà..."
                className="h-9 rounded-none pl-8 pr-8 text-xs font-medium"
              />
              {filters.searchQuery && (
                <button
                  type="button"
                  aria-label="Xóa từ khóa tìm kiếm"
                  onClick={() =>
                    setFilters((prev) => ({ ...prev, searchQuery: "" }))
                  }
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <Button
              type="button"
              variant="outline"
              onClick={() => setIsFilterOpen(true)}
              className="h-9 rounded-none border-foreground/35 px-4 text-xs font-bold uppercase tracking-[0.16em]"
            >
              <SlidersHorizontal className="mr-2 h-3.5 w-3.5" />
              Bộ lọc
              {activeFilterCount > 0 && (
                <span className="ml-1.5 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-foreground px-1 text-[10px] font-bold text-background">
                  {activeFilterCount}
                </span>
              )}
            </Button>
          </div>
        </div>
      </div>

      <ActiveFilterChips
        filters={filters}
        onRemoveCategory={handleToggleCategory}
        onRemoveSubcategory={handleToggleSubcategory}
        onRemoveTechnique={handleToggleTechnique}
        onRemoveColor={handleToggleColor}
        onRemovePriceRange={handleTogglePriceRange}
        onClearAll={handleResetFilters}
      />

      <section className="pt-8">
        {filteredProducts.length === 0 ? (
          <div className="flex flex-col items-center justify-center border border-dashed border-border py-20 text-center">
            <p className="text-lg font-bold uppercase tracking-[0.08em]">
              Không tìm thấy sản phẩm phù hợp
            </p>
            <p className="mt-2 text-sm font-medium text-muted-foreground">
              Hãy thử bỏ bớt một vài tiêu chí lọc để khám phá thêm tác phẩm lụa.
            </p>
            <Button
              type="button"
              variant="outline"
              onClick={handleResetFilters}
              className="mt-6 h-10 rounded-none px-6 text-xs font-bold uppercase tracking-[0.16em]"
            >
              Đặt lại bộ lọc
            </Button>
          </div>
        ) : (
          <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      <ProductFilterDrawer
        open={isFilterOpen}
        onOpenChange={setIsFilterOpen}
        filters={filters}
        totalMatchingProducts={filteredProducts.length}
        activeFilterCount={activeFilterCount}
        onToggleCategory={handleToggleCategory}
        onToggleSubcategory={handleToggleSubcategory}
        onToggleTechnique={handleToggleTechnique}
        onToggleColor={handleToggleColor}
        onTogglePriceRange={handleTogglePriceRange}
        onChangeSort={handleChangeSort}
        onResetFilters={handleResetFilters}
      />
    </div>
  );
}

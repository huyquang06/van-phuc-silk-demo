import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  COLOR_FILTER_OPTIONS,
  CRAFT_TECHNIQUES,
  PRICE_RANGE_OPTIONS,
  PRODUCT_CATEGORIES,
} from "@/data/products";
import {
  CraftTechnique,
  PriceRangeKey,
  ProductCategorySlug,
  ProductFilterState,
  ProductSubcategorySlug,
  SortOption,
} from "@/types/product";

interface ProductFilterDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  filters: ProductFilterState;
  totalMatchingProducts: number;
  activeFilterCount: number;
  onToggleCategory: (slug: ProductCategorySlug) => void;
  onToggleSubcategory: (slug: ProductSubcategorySlug) => void;
  onToggleTechnique: (technique: CraftTechnique) => void;
  onToggleColor: (colorName: string) => void;
  onTogglePriceRange: (key: PriceRangeKey) => void;
  onChangeSort: (sortBy: SortOption) => void;
  onResetFilters: () => void;
}

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "featured", label: "Nổi bật nhất" },
  { value: "newest", label: "Mới nhất" },
  { value: "price-asc", label: "Giá: Thấp đến cao" },
  { value: "price-desc", label: "Giá: Cao đến thấp" },
];

export function ProductFilterDrawer({
  open,
  onOpenChange,
  filters,
  totalMatchingProducts,
  activeFilterCount,
  onToggleCategory,
  onToggleSubcategory,
  onToggleTechnique,
  onToggleColor,
  onTogglePriceRange,
  onChangeSort,
  onResetFilters,
}: ProductFilterDrawerProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="flex w-full flex-col p-0 sm:max-w-md"
      >
        <SheetHeader className="border-b border-border px-6 py-5">
          <SheetTitle className="text-sm font-bold uppercase tracking-[0.18em]">
            Bộ lọc & Sắp xếp {activeFilterCount > 0 ? `(${activeFilterCount})` : ""}
          </SheetTitle>
          <SheetDescription className="text-xs font-medium">
            Lọc nhanh các dòng lụa Vạn Phúc theo danh mục, kỹ thuật dệt, màu sắc
            và ngân sách.
          </SheetDescription>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto px-6 py-2">
          <Accordion
            defaultValue={["sort", "categories", "subcategories"]}
            multiple
            className="w-full"
          >
            <AccordionItem value="sort">
              <AccordionTrigger className="py-4 text-xs font-bold uppercase tracking-[0.16em] hover:no-underline">
                Sắp xếp theo
              </AccordionTrigger>
              <AccordionContent>
                <RadioGroup
                  value={filters.sortBy}
                  onValueChange={(value) => onChangeSort(value as SortOption)}
                  className="space-y-2.5 pb-2"
                >
                  {SORT_OPTIONS.map((option) => (
                    <div
                      key={option.value}
                      className="flex items-center space-x-2.5"
                    >
                      <RadioGroupItem
                        value={option.value}
                        id={`sort-${option.value}`}
                      />
                      <Label
                        htmlFor={`sort-${option.value}`}
                        className="cursor-pointer text-sm font-medium"
                      >
                        {option.label}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="categories">
              <AccordionTrigger className="py-4 text-xs font-bold uppercase tracking-[0.16em] hover:no-underline">
                Danh mục chính
              </AccordionTrigger>
              <AccordionContent>
                <div className="space-y-3 pb-2">
                  {PRODUCT_CATEGORIES.map((category) => {
                    const isChecked = filters.categories.includes(category.slug);
                    return (
                      <label
                        key={category.slug}
                        className="flex cursor-pointer items-start gap-2.5"
                      >
                        <Checkbox
                          checked={isChecked}
                          onCheckedChange={() => onToggleCategory(category.slug)}
                          className="mt-0.5"
                        />
                        <div className="space-y-0.5">
                          <span className="block text-sm font-semibold text-foreground">
                            {category.label}
                          </span>
                          <span className="block text-xs font-medium text-muted-foreground">
                            {category.shortDescription}
                          </span>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="subcategories">
              <AccordionTrigger className="py-4 text-xs font-bold uppercase tracking-[0.16em] hover:no-underline">
                Phân loại chi tiết
              </AccordionTrigger>
              <AccordionContent>
                <div className="space-y-2.5 pb-2">
                  {PRODUCT_CATEGORIES.flatMap((category) =>
                    category.subcategories.map((sub) => {
                      const isChecked = filters.subcategories.includes(sub.slug);
                      return (
                        <label
                          key={sub.slug}
                          className="flex cursor-pointer items-center gap-2.5"
                        >
                          <Checkbox
                            checked={isChecked}
                            onCheckedChange={() => onToggleSubcategory(sub.slug)}
                          />
                          <span className="text-sm font-medium text-foreground">
                            {sub.label}
                          </span>
                        </label>
                      );
                    })
                  )}
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="techniques">
              <AccordionTrigger className="py-4 text-xs font-bold uppercase tracking-[0.16em] hover:no-underline">
                Kỹ thuật chế tác
              </AccordionTrigger>
              <AccordionContent>
                <div className="space-y-2.5 pb-2">
                  {CRAFT_TECHNIQUES.map((technique) => {
                    const isChecked = filters.techniques.includes(technique);
                    return (
                      <label
                        key={technique}
                        className="flex cursor-pointer items-center gap-2.5"
                      >
                        <Checkbox
                          checked={isChecked}
                          onCheckedChange={() => onToggleTechnique(technique)}
                        />
                        <span className="text-sm font-medium text-foreground">
                          {technique}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="colors">
              <AccordionTrigger className="py-4 text-xs font-bold uppercase tracking-[0.16em] hover:no-underline">
                Màu sắc
              </AccordionTrigger>
              <AccordionContent>
                <div className="flex flex-wrap gap-2 pb-2">
                  {COLOR_FILTER_OPTIONS.map((color) => {
                    const isSelected = filters.colorNames.includes(color.name);
                    return (
                      <button
                        key={color.name}
                        type="button"
                        onClick={() => onToggleColor(color.name)}
                        className={`flex items-center gap-2 border px-3 py-1.5 text-xs font-semibold transition-colors ${
                          isSelected
                            ? "border-foreground bg-foreground text-background"
                            : "border-border bg-background text-foreground hover:border-foreground/50"
                        }`}
                      >
                        <span
                          className="h-3 w-3 rounded-full border border-black/15"
                          style={{ backgroundColor: color.hex }}
                        />
                        {color.name}
                      </button>
                    );
                  })}
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="price">
              <AccordionTrigger className="py-4 text-xs font-bold uppercase tracking-[0.16em] hover:no-underline">
                Khoảng giá
              </AccordionTrigger>
              <AccordionContent>
                <div className="space-y-2.5 pb-2">
                  {PRICE_RANGE_OPTIONS.map((range) => {
                    const isChecked = filters.priceRanges.includes(range.key);
                    return (
                      <label
                        key={range.key}
                        className="flex cursor-pointer items-center gap-2.5"
                      >
                        <Checkbox
                          checked={isChecked}
                          onCheckedChange={() => onTogglePriceRange(range.key)}
                        />
                        <span className="text-sm font-medium text-foreground">
                          {range.label}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>

        <SheetFooter className="border-t border-border bg-background px-6 py-4 sm:flex-row sm:justify-between">
          <Button
            type="button"
            variant="outline"
            onClick={onResetFilters}
            disabled={activeFilterCount === 0}
            className="h-11 rounded-none px-5 text-xs font-bold uppercase tracking-[0.16em]"
          >
            Xóa bộ lọc
          </Button>
          <Button
            type="button"
            onClick={() => onOpenChange(false)}
            className="h-11 flex-1 rounded-none text-xs font-bold uppercase tracking-[0.16em]"
          >
            Xem {totalMatchingProducts} sản phẩm
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}

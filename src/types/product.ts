export type ProductCategorySlug =
  | "silk-fabric"
  | "silk-scarf-accessory"
  | "limited-collection"
  | "gift-set"
  | "silk-home";

export type ProductSubcategorySlug =
  | "raw-silk"
  | "heritage-van-silk"
  | "satin-silk"
  | "art-scarf"
  | "color-block-scarf"
  | "dyed-van-scarf"
  | "hand-painted"
  | "artisan-tie"
  | "edition-collection"
  | "personal-gift-set"
  | "corporate-gift"
  | "silk-bedding"
  | "silk-lacquer";

export type CraftTechnique =
  | "Dệt vân cổ"
  | "Vẽ tay độc bản"
  | "Nhuộm nghệ thuật"
  | "Dệt satin tơ tằm"
  | "Lụa sơn mài";

export type PriceRangeKey = "under-1m" | "1m-to-3m" | "over-3m";

export type SortOption = "featured" | "newest" | "price-asc" | "price-desc";

export interface ProductColorVariant {
  id: string;
  name: string;
  hex: string;
  surfaceGradient: string;
}

export interface ProductCategory {
  slug: ProductCategorySlug;
  label: string;
  shortDescription: string;
  subcategories: {
    slug: ProductSubcategorySlug;
    label: string;
  }[];
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  category: ProductCategorySlug;
  subcategory: ProductSubcategorySlug;
  subcategoryLabel: string;
  technique: CraftTechnique;
  price: number;
  unitLabel: string;
  dimensions: string;
  artisanWorkshop: string;
  badge?: "Mới" | "Giới hạn" | "Bán chạy" | "Độc bản";
  isFeatured?: boolean;
  isNew?: boolean;
  colors: ProductColorVariant[];
}

export interface ProductFilterState {
  searchQuery: string;
  categories: ProductCategorySlug[];
  subcategories: ProductSubcategorySlug[];
  techniques: CraftTechnique[];
  colorNames: string[];
  priceRanges: PriceRangeKey[];
  sortBy: SortOption;
}

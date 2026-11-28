import {
  CraftTechnique,
  PriceRangeKey,
  Product,
  ProductCategory,
} from "@/types/product";

/* Categories sourced from luavanvanphuc.com */
export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    slug: "silk-fabric",
    label: "Lụa Tơ Tằm & Vải",
    shortDescription: "Lụa tơ tằm, lụa vân cổ nghệ nhân, lụa satin tơ tằm",
    subcategories: [
      { slug: "raw-silk", label: "Lụa tơ tằm" },
      { slug: "heritage-van-silk", label: "Lụa vân cổ nghệ nhân" },
      { slug: "satin-silk", label: "Lụa satin tơ tằm" },
    ],
  },
  {
    slug: "silk-scarf-accessory",
    label: "Khăn Lụa & Phụ Kiện",
    shortDescription: "Khăn nghệ thuật, phối màu, vẽ tay độc bản, cà vạt",
    subcategories: [
      { slug: "art-scarf", label: "Khăn lụa nghệ thuật" },
      { slug: "color-block-scarf", label: "Khăn phối màu / Đa sắc" },
      { slug: "dyed-van-scarf", label: "Khăn lụa vân nhuộm nghệ thuật" },
      { slug: "hand-painted", label: "Vẽ tay độc bản" },
      { slug: "artisan-tie", label: "Cà vạt tơ tằm nghệ nhân" },
    ],
  },
  {
    slug: "limited-collection",
    label: "Bộ Sưu Tập & Giới Hạn",
    shortDescription: "Phiên bản giới hạn (Edition) & Bộ sưu tập theo mùa",
    subcategories: [
      { slug: "edition-collection", label: "Bộ sưu tập / Phiên bản giới hạn" },
    ],
  },
  {
    slug: "gift-set",
    label: "Quà Tặng & Doanh Nghiệp",
    shortDescription: "Set quà Phu Thê, Tình Thân, Duyên Dáng & quà đối ngoại",
    subcategories: [
      { slug: "personal-gift-set", label: "Set quà tặng" },
      { slug: "corporate-gift", label: "Quà doanh nghiệp / Đối ngoại" },
    ],
  },
  {
    slug: "silk-home",
    label: "Silk Home",
    shortDescription: "Vỏ chăn, gối tơ tằm & tác phẩm Silk Lacquer",
    subcategories: [
      { slug: "silk-bedding", label: "Vỏ chăn, gối tơ tằm" },
      { slug: "silk-lacquer", label: "Silk Lacquer (Lụa sơn mài)" },
    ],
  },
];

export const CRAFT_TECHNIQUES: CraftTechnique[] = [
  "Dệt vân cổ",
  "Vẽ tay độc bản",
  "Nhuộm nghệ thuật",
  "Dệt satin tơ tằm",
  "Lụa sơn mài",
];

export const PRICE_RANGE_OPTIONS: {
  key: PriceRangeKey;
  label: string;
  matches: (price: number) => boolean;
}[] = [
  {
    key: "under-1m",
    label: "Dưới 1.000.000 ₫",
    matches: (price) => price < 1_000_000,
  },
  {
    key: "1m-to-3m",
    label: "1.000.000 ₫ – 3.000.000 ₫",
    matches: (price) => price >= 1_000_000 && price <= 3_000_000,
  },
  {
    key: "over-3m",
    label: "Trên 3.000.000 ₫",
    matches: (price) => price > 3_000_000,
  },
];

export const COLOR_FILTER_OPTIONS: { name: string; hex: string }[] = [
  { name: "Trắng ngà", hex: "#EAE4D7" },
  { name: "Đỏ son", hex: "#9E2A22" },
  { name: "Xanh ngọc", hex: "#2E6B5E" },
  { name: "Xanh chàm", hex: "#223E5C" },
  { name: "Vàng đồng", hex: "#B68634" },
  { name: "Nâu đất", hex: "#6F533E" },
  { name: "Đen than", hex: "#242321" },
];

export const PRODUCTS: Product[] = [
  {
    id: "vp-001",
    slug: "lua-van-co-tho-doi",
    name: "Lụa Vân Cổ Thọ Dơi",
    subtitle: "Lụa vân cổ nghệ nhân • 100% tơ tằm",
    category: "silk-fabric",
    subcategory: "heritage-van-silk",
    subcategoryLabel: "Lụa vân cổ nghệ nhân",
    technique: "Dệt vân cổ",
    price: 780_000,
    unitLabel: "/ mét",
    dimensions: "Khổ 90 cm",
    artisanWorkshop: "Xưởng Nghệ nhân Vạn Phúc",
    badge: "Bán chạy",
    isFeatured: true,
    colors: [
      {
        id: "c1",
        name: "Xanh ngọc",
        hex: "#2E6B5E",
        surfaceGradient:
          "linear-gradient(135deg, #215247 0%, #448576 55%, #183C34 100%)",
      },
      {
        id: "c2",
        name: "Đỏ son",
        hex: "#9E2A22",
        surfaceGradient:
          "linear-gradient(135deg, #862018 0%, #BC443A 55%, #5D1510 100%)",
      },
      {
        id: "c3",
        name: "Trắng ngà",
        hex: "#EAE4D7",
        surfaceGradient:
          "linear-gradient(135deg, #DFD7C8 0%, #F4EFE5 55%, #CBC0AD 100%)",
      },
    ],
  },
  {
    id: "vp-002",
    slug: "lua-van-phuong-tho",
    name: "Lụa Vân Phượng Thọ",
    subtitle: "Họa tiết phục dựng • Dệt hai mặt",
    category: "silk-fabric",
    subcategory: "heritage-van-silk",
    subcategoryLabel: "Lụa vân cổ nghệ nhân",
    technique: "Dệt vân cổ",
    price: 850_000,
    unitLabel: "/ mét",
    dimensions: "Khổ 90 cm",
    artisanWorkshop: "Hộ dệt Minh Tâm",
    badge: "Mới",
    isNew: true,
    isFeatured: true,
    colors: [
      {
        id: "c1",
        name: "Vàng đồng",
        hex: "#B68634",
        surfaceGradient:
          "linear-gradient(135deg, #986B22 0%, #CCA152 55%, #6F4C16 100%)",
      },
      {
        id: "c2",
        name: "Đỏ son",
        hex: "#9E2A22",
        surfaceGradient:
          "linear-gradient(135deg, #8A231B 0%, #BE483E 55%, #611711 100%)",
      },
    ],
  },
  {
    id: "vp-003",
    slug: "lua-satin-to-tam-tron",
    name: "Lụa Satin Tơ Tằm Cao Cấp",
    subtitle: "Mềm bóng tự nhiên • Độ rũ thanh lịch",
    category: "silk-fabric",
    subcategory: "satin-silk",
    subcategoryLabel: "Lụa satin tơ tằm",
    technique: "Dệt satin tơ tằm",
    price: 620_000,
    unitLabel: "/ mét",
    dimensions: "Khổ 115 cm",
    artisanWorkshop: "Nhà lụa Lan Hương",
    colors: [
      {
        id: "c1",
        name: "Trắng ngà",
        hex: "#EAE4D7",
        surfaceGradient:
          "linear-gradient(135deg, #E2DBD0 0%, #F7F4ED 55%, #CFC6B8 100%)",
      },
      {
        id: "c2",
        name: "Đen than",
        hex: "#242321",
        surfaceGradient:
          "linear-gradient(135deg, #1E1D1B 0%, #44423E 55%, #111110 100%)",
      },
      {
        id: "c3",
        name: "Xanh chàm",
        hex: "#223E5C",
        surfaceGradient:
          "linear-gradient(135deg, #1B334D 0%, #3C638C 55%, #132436 100%)",
      },
    ],
  },
  {
    id: "vp-004",
    slug: "vai-lua-to-tam-van-may",
    name: "Lụa Tơ Tằm Vân Mây",
    subtitle: "Vải lụa truyền thống • May áo dài",
    category: "silk-fabric",
    subcategory: "raw-silk",
    subcategoryLabel: "Lụa tơ tằm",
    technique: "Dệt vân cổ",
    price: 690_000,
    unitLabel: "/ mét",
    dimensions: "Khổ 90 cm",
    artisanWorkshop: "Nếp nhà Tơ Vàng",
    colors: [
      {
        id: "c1",
        name: "Xanh chàm",
        hex: "#223E5C",
        surfaceGradient:
          "linear-gradient(135deg, #1E3854 0%, #426991 55%, #16293D 100%)",
      },
      {
        id: "c2",
        name: "Nâu đất",
        hex: "#6F533E",
        surfaceGradient:
          "linear-gradient(135deg, #5C4432 0%, #8E6E56 55%, #412F22 100%)",
      },
    ],
  },
  {
    id: "vp-005",
    slug: "khan-lua-ve-tay-hoa-sen",
    name: "Khăn Lụa Vẽ Tay Hoa Sen",
    subtitle: "Vẽ tay độc bản • Tơ tằm 100%",
    category: "silk-scarf-accessory",
    subcategory: "hand-painted",
    subcategoryLabel: "Vẽ tay độc bản",
    technique: "Vẽ tay độc bản",
    price: 1_850_000,
    unitLabel: "/ chiếc",
    dimensions: "90 × 180 cm",
    artisanWorkshop: "Xưởng Họa sĩ Vạn Phúc",
    badge: "Độc bản",
    isFeatured: true,
    isNew: true,
    colors: [
      {
        id: "c1",
        name: "Trắng ngà",
        hex: "#EAE4D7",
        surfaceGradient:
          "linear-gradient(135deg, #DFD6C7 0%, #F4EFE6 50%, #B88B7D 100%)",
      },
      {
        id: "c2",
        name: "Xanh ngọc",
        hex: "#2E6B5E",
        surfaceGradient:
          "linear-gradient(135deg, #27584E 0%, #528C7F 55%, #1C4039 100%)",
      },
    ],
  },
  {
    id: "vp-006",
    slug: "khan-lua-phoi-mau-da-sac",
    name: "Khăn Lụa Phối Màu Đa Sắc",
    subtitle: "Khăn choàng • Nhuộm chuyển sắc thủ công",
    category: "silk-scarf-accessory",
    subcategory: "color-block-scarf",
    subcategoryLabel: "Khăn phối màu / Đa sắc",
    technique: "Nhuộm nghệ thuật",
    price: 1_150_000,
    unitLabel: "/ chiếc",
    dimensions: "70 × 180 cm",
    artisanWorkshop: "Xưởng Hiên Tơ",
    badge: "Bán chạy",
    isFeatured: true,
    colors: [
      {
        id: "c1",
        name: "Vàng đồng",
        hex: "#B68634",
        surfaceGradient:
          "linear-gradient(135deg, #9E3B2B 0%, #C78F42 52%, #3D5B59 100%)",
      },
      {
        id: "c2",
        name: "Xanh chàm",
        hex: "#223E5C",
        surfaceGradient:
          "linear-gradient(135deg, #1E3A5F 0%, #6A89A7 55%, #C9B59C 100%)",
      },
    ],
  },
  {
    id: "vp-007",
    slug: "khan-lua-van-nhuom-nghe-thuat",
    name: "Khăn Lụa Vân Nhuộm Nghệ Thuật",
    subtitle: "Khăn vuông • Nhuộm thảo mộc tự nhiên",
    category: "silk-scarf-accessory",
    subcategory: "dyed-van-scarf",
    subcategoryLabel: "Khăn lụa vân nhuộm nghệ thuật",
    technique: "Nhuộm nghệ thuật",
    price: 890_000,
    unitLabel: "/ chiếc",
    dimensions: "90 × 90 cm",
    artisanWorkshop: "Nhà lụa Lan Hương",
    colors: [
      {
        id: "c1",
        name: "Nâu đất",
        hex: "#6F533E",
        surfaceGradient:
          "linear-gradient(135deg, #654A36 0%, #9E7C60 55%, #473324 100%)",
      },
      {
        id: "c2",
        name: "Đỏ son",
        hex: "#9E2A22",
        surfaceGradient:
          "linear-gradient(135deg, #8C251C 0%, #BF4E44 55%, #5C1711 100%)",
      },
    ],
  },
  {
    id: "vp-008",
    slug: "ca-vat-to-tam-nghe-nhan",
    name: "Cà Vạt Tơ Tằm Nghệ Nhân",
    subtitle: "Dệt vân cổ • Khâu tay hoàn thiện",
    category: "silk-scarf-accessory",
    subcategory: "artisan-tie",
    subcategoryLabel: "Cà vạt tơ tằm nghệ nhân",
    technique: "Dệt vân cổ",
    price: 750_000,
    unitLabel: "/ chiếc",
    dimensions: "Bản 7,5 cm",
    artisanWorkshop: "Lụa Hồng Phúc",
    colors: [
      {
        id: "c1",
        name: "Đen than",
        hex: "#242321",
        surfaceGradient:
          "linear-gradient(135deg, #1E1D1C 0%, #484643 55%, #121110 100%)",
      },
      {
        id: "c2",
        name: "Xanh chàm",
        hex: "#223E5C",
        surfaceGradient:
          "linear-gradient(135deg, #1B334D 0%, #3A5E85 55%, #122336 100%)",
      },
      {
        id: "c3",
        name: "Đỏ son",
        hex: "#9E2A22",
        surfaceGradient:
          "linear-gradient(135deg, #7C1F18 0%, #AD3A31 55%, #52130E 100%)",
      },
    ],
  },
  {
    id: "vp-009",
    slug: "bo-suu-tap-di-san-edition-26",
    name: "Bộ Sưu Tập Di Sản — Edition 26",
    subtitle: "Phiên bản giới hạn 50 tác phẩm đánh số",
    category: "limited-collection",
    subcategory: "edition-collection",
    subcategoryLabel: "Bộ sưu tập / Phiên bản giới hạn",
    technique: "Vẽ tay độc bản",
    price: 4_200_000,
    unitLabel: "/ tác phẩm",
    dimensions: "110 × 200 cm",
    artisanWorkshop: "Hội Nghệ nhân Vạn Phúc",
    badge: "Giới hạn",
    isFeatured: true,
    isNew: true,
    colors: [
      {
        id: "c1",
        name: "Vàng đồng",
        hex: "#B68634",
        surfaceGradient:
          "linear-gradient(135deg, #2D261F 0%, #B68634 55%, #5C4321 100%)",
      },
      {
        id: "c2",
        name: "Đen than",
        hex: "#242321",
        surfaceGradient:
          "linear-gradient(135deg, #1A1918 0%, #524B42 55%, #0F0E0D 100%)",
      },
    ],
  },
  {
    id: "vp-010",
    slug: "set-qua-tang-phu-the",
    name: "Set Quà Tặng Phu Thê",
    subtitle: "01 Khăn lụa vẽ tay + 01 Cà vạt tơ tằm + Hộp sơn mài",
    category: "gift-set",
    subcategory: "personal-gift-set",
    subcategoryLabel: "Set quà tặng",
    technique: "Dệt vân cổ",
    price: 2_650_000,
    unitLabel: "/ hộp quà",
    dimensions: "Hộp 32 × 24 × 6 cm",
    artisanWorkshop: "Vạn Phúc Silk Studio",
    badge: "Bán chạy",
    isFeatured: true,
    colors: [
      {
        id: "c1",
        name: "Đỏ son",
        hex: "#9E2A22",
        surfaceGradient:
          "linear-gradient(135deg, #7A1E17 0%, #AD3A30 55%, #4A110C 100%)",
      },
      {
        id: "c2",
        name: "Vàng đồng",
        hex: "#B68634",
        surfaceGradient:
          "linear-gradient(135deg, #7D5B23 0%, #B8914B 55%, #4F3814 100%)",
      },
    ],
  },
  {
    id: "vp-011",
    slug: "qua-tang-doanh-nghiep-tinh-than",
    name: "Set Quà Đối Ngoại Tình Thân",
    subtitle: "Quà doanh nghiệp • Hỗ trợ khắc tên & thêu logo",
    category: "gift-set",
    subcategory: "corporate-gift",
    subcategoryLabel: "Quà doanh nghiệp / Đối ngoại",
    technique: "Nhuộm nghệ thuật",
    price: 1_950_000,
    unitLabel: "/ hộp quà",
    dimensions: "Hộp giấy mỹ thuật cao cấp",
    artisanWorkshop: "Vạn Phúc Silk Studio",
    colors: [
      {
        id: "c1",
        name: "Xanh chàm",
        hex: "#223E5C",
        surfaceGradient:
          "linear-gradient(135deg, #1A3047 0%, #3E6085 55%, #112030 100%)",
      },
      {
        id: "c2",
        name: "Nâu đất",
        hex: "#6F533E",
        surfaceGradient:
          "linear-gradient(135deg, #543D2C 0%, #8A6B52 55%, #38281C 100%)",
      },
    ],
  },
  {
    id: "vp-012",
    slug: "goi-lua-van-co-tho-doi-silk-home",
    name: "Bộ Gối Lụa Vân Cổ Thọ Dơi",
    subtitle: "Silk Home • Vỏ gối 100% tơ tằm nâng niu giấc ngủ",
    category: "silk-home",
    subcategory: "silk-bedding",
    subcategoryLabel: "Vỏ chăn, gối tơ tằm",
    technique: "Dệt vân cổ",
    price: 2_400_000,
    unitLabel: "/ cặp",
    dimensions: "50 × 70 cm",
    artisanWorkshop: "Nếp nhà Tơ Vàng",
    badge: "Mới",
    isNew: true,
    colors: [
      {
        id: "c1",
        name: "Trắng ngà",
        hex: "#EAE4D7",
        surfaceGradient:
          "linear-gradient(135deg, #E2DACB 0%, #F5F1E9 55%, #CCC2B0 100%)",
      },
      {
        id: "c2",
        name: "Xanh ngọc",
        hex: "#2E6B5E",
        surfaceGradient:
          "linear-gradient(135deg, #25574C 0%, #4A877A 55%, #193D35 100%)",
      },
    ],
  },
  {
    id: "vp-013",
    slug: "tac-pham-silk-lacquer-sen-viet",
    name: "Tác Phẩm Silk Lacquer Sen Việt",
    subtitle: "Giao thoa Lụa Vạn Phúc & Sơn mài truyền thống",
    category: "silk-home",
    subcategory: "silk-lacquer",
    subcategoryLabel: "Silk Lacquer (Lụa sơn mài)",
    technique: "Lụa sơn mài",
    price: 5_800_000,
    unitLabel: "/ tác phẩm",
    dimensions: "40 × 60 cm",
    artisanWorkshop: "Xưởng Nghệ nhân Vạn Phúc",
    badge: "Độc bản",
    isFeatured: true,
    colors: [
      {
        id: "c1",
        name: "Đen than",
        hex: "#242321",
        surfaceGradient:
          "linear-gradient(135deg, #171615 0%, #6D5236 55%, #0D0C0B 100%)",
      },
      {
        id: "c2",
        name: "Đỏ son",
        hex: "#9E2A22",
        surfaceGradient:
          "linear-gradient(135deg, #54140F 0%, #A33529 55%, #240A08 100%)",
      },
    ],
  },
];

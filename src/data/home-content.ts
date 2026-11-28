export interface HeritagePillar {
  index: string;
  title: string;
  description: string;
}

export interface FeaturedCategoryHighlight {
  slug: string;
  kicker: string;
  title: string;
  summary: string;
  surfaceGradient: string;
}

export const HOME_HERO_CONTENT = {
  eyebrow: "LÀNG LỤA VẠN PHÚC • HÀ ĐÔNG • TỪ THẾ KỶ IX",
  headline: "TINH HOA LỤA VIỆT TRONG NGÔN NGỮ ĐƯƠNG ĐẠI",
  lead: "Hơn một nghìn năm giữ nhịp khung cửi. Từng tấm lụa tơ tằm Vạn Phúc được dệt thủ công từ 100% tơ tự nhiên — kết hợp kỹ nghệ lụa vân cổ nghệ nhân với thẩm mỹ tối giản cho không gian và trang phục hôm nay.",
  primaryCtaLabel: "Khám phá sản phẩm",
  secondaryCtaLabel: "Câu chuyện làng nghề",
};

export const HERITAGE_STATEMENT = {
  sectionLabel: "CHUYỆN LÀNG NGHỀ",
  heading:
    "Chúng tôi giữ trọn bản sắc khung cửi truyền thống, để mỗi tấm lụa vừa có chiều sâu di sản vừa chạm đúng nhịp sống hiện đại.",
  paragraphs: [
    "Làng lụa Vạn Phúc (Hà Đông, Hà Nội) là cái nôi của dòng lụa vân hoa trứ danh — nơi hoa văn thọ dơi, vân mây, hoa sen được dệt chìm nổi trực tiếp trên cấu trúc sợi tơ thay vì in bề mặt.",
    "Từ những thước vải áo dài mềm nhẹ, khăn lụa vẽ tay độc bản cho đến bộ quà tặng đối ngoại và dòng Silk Home, mọi tác phẩm đều được tuyển chọn trực tiếp từ tay các nghệ nhân nhiều thế hệ.",
  ],
  metrics: [
    { value: "1.000+", label: "Năm lịch sử dệt lụa" },
    { value: "100%", label: "Tơ tằm tự nhiên nguyên chất" },
    { value: "05", label: "Nhóm tác phẩm di sản tiêu biểu" },
  ],
};

export const HERITAGE_PILLARS: HeritagePillar[] = [
  {
    index: "01",
    title: "Tơ tằm tuyển chọn",
    description:
      "Sợi tơ ươm đều tay từ kén tằm chín vàng, mang lại cảm giác mát dịu vào mùa hè và ấm áp khi trời se lạnh.",
  },
  {
    index: "02",
    title: "Hoa văn dệt chìm nổi",
    description:
      "Kỹ thuật lụa vân cổ nghệ nhân giúp họa tiết hiện lên tinh xảo dưới ánh sáng tự nhiên trên cả hai mặt vải.",
  },
  {
    index: "03",
    title: "Độc bản & minh bạch",
    description:
      "Mỗi sản phẩm gắn liền với xưởng dệt và nghệ nhân chế tác, phù hợp cả mua dùng lẫn quà tặng đối ngoại cao cấp.",
  },
];

export const FEATURED_CATEGORY_HIGHLIGHTS: FeaturedCategoryHighlight[] = [
  {
    slug: "silk-fabric",
    kicker: "01 / VẢI LỤA NGHỆ NHÂN",
    title: "Lụa Tơ Tằm & Lụa Vân Cổ",
    summary:
      "Vải lụa tơ tằm nguyên chất, lụa vân phục dựng họa tiết cổ và lụa satin rủ mượt cho áo dài & thiết kế cao cấp.",
    surfaceGradient:
      "linear-gradient(135deg, #273E3A 0%, #4E726B 55%, #1A2B28 100%)",
  },
  {
    slug: "silk-scarf-accessory",
    kicker: "02 / PHỤ KIỆN NGHỆ THUẬT",
    title: "Khăn Lụa & Vẽ Tay Độc Bản",
    summary:
      "Khăn lụa nghệ thuật, khăn phối màu đa sắc, khăn vẽ tay hoa sen độc bản và cà vạt tơ tằm nghệ nhân.",
    surfaceGradient:
      "linear-gradient(135deg, #7A2E25 0%, #B45546 55%, #4A1913 100%)",
  },
  {
    slug: "gift-set",
    kicker: "03 / QUÀ TẶNG ĐỐI NGOẠI",
    title: "Set Quà Tặng & Doanh Nghiệp",
    summary:
      "Hộp quà Phu Thê, Tình Thân, Duyên Dáng và các giải pháp quà tặng ngoại giao mang dấu ấn văn hóa Việt.",
    surfaceGradient:
      "linear-gradient(135deg, #6E5840 0%, #A98E6E 55%, #423324 100%)",
  },
  {
    slug: "silk-home",
    kicker: "04 / KHÔNG GIAN SỐNG",
    title: "Silk Home & Lụa Sơn Mài",
    summary:
      "Vỏ chăn, gối lụa vân cổ tơ tằm và tác phẩm Silk Lacquer giao thoa giữa lụa Vạn Phúc và sơn mài truyền thống.",
    surfaceGradient:
      "linear-gradient(135deg, #2E3440 0%, #586375 55%, #1D2129 100%)",
  },
];

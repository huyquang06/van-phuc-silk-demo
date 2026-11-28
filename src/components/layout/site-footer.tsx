import { Link } from "react-router-dom";
import { PRODUCT_CATEGORIES } from "@/data/products";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="space-y-4 md:col-span-5">
            <p className="text-sm font-bold uppercase tracking-[0.24em] text-foreground">
              VẠN PHÚC SILK
            </p>
            <p className="max-w-sm text-sm font-medium leading-relaxed text-muted-foreground">
              Làng lụa truyền thống hơn 1.000 năm tuổi tại Hà Đông, Hà Nội — giữ
              gìn kỹ nghệ dệt lụa vân cổ nghệ nhân trong diện mạo tối giản đương
              đại.
            </p>
          </div>

          <div className="space-y-3 md:col-span-4">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-foreground">
              Danh mục sản phẩm
            </p>
            <ul className="space-y-2 text-sm font-medium text-muted-foreground">
              {PRODUCT_CATEGORIES.map((category) => (
                <li key={category.slug}>
                  <Link
                    to={`/products?category=${category.slug}`}
                    className="transition-colors hover:text-foreground"
                  >
                    {category.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3 md:col-span-3">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-foreground">
              Liên hệ làng nghề
            </p>
            <ul className="space-y-2 text-sm font-medium text-muted-foreground">
              <li>Số 1, ngõ 8 Phố Lụa Vạn Phúc, Hà Đông, Hà Nội</li>
              <li>Điện thoại / Zalo: 0961 029 298</li>
              <li>Mở cửa: 08:00 – 20:00 hằng ngày</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-4 border-t border-border pt-6 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground sm:flex-row">
          <span>© 2026 VẠN PHÚC SILK</span>
          <span>Hà Đông • Hà Nội • Việt Nam</span>
        </div>
      </div>
    </footer>
  );
}

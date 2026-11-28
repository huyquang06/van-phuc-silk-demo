import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HOME_HERO_CONTENT } from "@/data/home-content";

export function HeroSection() {
  return (
    <section className="mx-auto max-w-7xl px-6 pt-14 pb-20 lg:px-10 lg:pt-20 lg:pb-28">
      <div className="space-y-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="grid gap-8 lg:grid-cols-12 lg:items-end"
        >
          <div className="space-y-5 lg:col-span-8">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-muted-foreground">
              {HOME_HERO_CONTENT.eyebrow}
            </p>
            <h1 className="text-4xl font-bold uppercase leading-[1.08] tracking-[0.05em] text-foreground sm:text-5xl lg:text-6xl">
              {HOME_HERO_CONTENT.headline}
            </h1>
          </div>

          <div className="space-y-6 lg:col-span-4">
            <p className="text-sm font-medium leading-relaxed text-muted-foreground">
              {HOME_HERO_CONTENT.lead}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Link to="/products">
                <Button className="h-11 rounded-none px-7 text-xs font-bold uppercase tracking-[0.16em]">
                  {HOME_HERO_CONTENT.primaryCtaLabel}
                  <ArrowRight className="ml-2 h-3.5 w-3.5" />
                </Button>
              </Link>
              <a href="#heritage-story">
                <Button
                  variant="outline"
                  className="h-11 rounded-none border-foreground/35 px-6 text-xs font-bold uppercase tracking-[0.16em]"
                >
                  {HOME_HERO_CONTENT.secondaryCtaLabel}
                </Button>
              </a>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.12 }}
          className="grid gap-4 lg:grid-cols-12"
        >
          <div
            className="relative flex min-h-[360px] flex-col justify-between overflow-hidden p-8 text-white sm:min-h-[440px] lg:col-span-8"
            style={{
              background:
                "linear-gradient(135deg, #1E1C1A 0%, #4A392C 45%, #8F6C50 85%, #2B241E 100%)",
            }}
          >
            <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.2em] text-white/80">
              <span>LỤA VÂN CỔ NGHỆ NHÂN</span>
              <span>VẠN PHÚC • HÀ NỘI</span>
            </div>
            <div className="max-w-md space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/80">
                Dệt thủ công 100% tơ tằm
              </p>
              <p className="text-2xl font-bold uppercase tracking-[0.06em] sm:text-3xl">
                Chạm vào độ rủ tinh tế của sợi tơ nghìn năm
              </p>
            </div>
          </div>

          <div
            className="relative flex min-h-[240px] flex-col justify-between overflow-hidden p-8 text-foreground lg:col-span-4"
            style={{
              background:
                "linear-gradient(155deg, #EAE5DC 0%, #D9D1C3 55%, #C8BEB0 100%)",
            }}
          >
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-foreground/75">
              TUYỂN CHỌN 2026
            </span>
            <div className="space-y-3">
              <p className="text-lg font-bold uppercase tracking-[0.1em]">
                Khăn vẽ tay độc bản & Silk Home
              </p>
              <p className="text-xs font-medium leading-relaxed text-foreground/80">
                Đặt trực tiếp từ các hộ nghề uy tín tại phố lụa Vạn Phúc với
                nguồn gốc chất liệu minh bạch.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

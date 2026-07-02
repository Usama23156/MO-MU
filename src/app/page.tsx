"use client";

import React, { useEffect } from "react";
import Hero from "@/_component/Hero/page";
import AOS from "aos";
import "aos/dist/aos.css";
import CategoriesSwaper from "@/_component/category swiper/page";
import SaleHome from "@/_component/sale home/page";
import { ProductGridSkeleton } from "@/_component/ui/Skeleton";
import { useSelector, useDispatch } from "react-redux";
import { fetchBrands } from "@/store/brandsSlice";
import type { RootState, AppDispatch } from "@/store/store";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation, Autoplay } from "swiper/modules";
import Link from "next/link";
import { motion } from "framer-motion";
import SectionHeader from "@/_component/ui/SectionHeader";
import FeaturesBar from "@/_component/ui/FeaturesBar";
import PromoBanner from "@/_component/ui/PromoBanner";
import Newsletter from "@/_component/ui/Newsletter";

export default function Home() {
  const dispatch = useDispatch<AppDispatch>();
  const { data: brands, loading } = useSelector((state: RootState) => state.brands);

  useEffect(() => {
    dispatch(fetchBrands());
  }, [dispatch]);

  useEffect(() => {
    const initAOS = async () => {
      await import("aos");
      AOS.init({ duration: 800, easing: "ease", once: true, anchorPlacement: "top-bottom" });
    };
    initAOS();
  }, []);

  return (
    <>
      <Hero />
      <FeaturesBar />

      <section className="section-padding">
        <div className="container-premium">
          <SectionHeader
            title="شركاؤنا"
            subtitle="أفضل العلامات التجارية الموثوقة"
            viewAllHref="/brands"
          />

          {loading ? (
            <ProductGridSkeleton count={5} />
          ) : (
            <Swiper
              modules={[Navigation, Autoplay]}
              spaceBetween={16}
              slidesPerView={2}
              breakpoints={{
                375: { slidesPerView: 2, spaceBetween: 16 },
                640: { slidesPerView: 3, spaceBetween: 20 },
                768: { slidesPerView: 4, spaceBetween: 20 },
                1024: { slidesPerView: 5, spaceBetween: 24 },
                1280: { slidesPerView: 6, spaceBetween: 24 },
              }}
              navigation
              loop
              autoplay={{ delay: 3000, disableOnInteraction: false }}
              className="brand-swiper pb-4"
            >
              {brands.map((brand, i) => (
                <SwiperSlide key={brand.id}>
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Link
                      href={`/productDetails/brand/${brand.id.toString()}`}
                      className="card-premium flex items-center justify-center p-4 h-28 md:h-32 group"
                    >
                      <img
                        src={brand.image ?? "/hero1.jpg"}
                        alt={brand.name}
                        loading="lazy"
                        className="object-contain w-full h-full max-h-20 group-hover:scale-105 transition-transform duration-300"
                      />
                    </Link>
                  </motion.div>
                </SwiperSlide>
              ))}
            </Swiper>
          )}
        </div>
      </section>

      <section className="section-padding bg-(--surface)">
        <div className="container-premium">
          <PromoBanner
            title="خصومات تصل إلى 30%"
            subtitle="على مجموعة مختارة من المنتجات الطازجة والمجمدة"
            ctaLabel="تسوق العروض"
            ctaHref="/productDetails/sales/all"
            imageSrc="/offer1.jpg"
          />
        </div>
      </section>

      <CategoriesSwaper />
      <SaleHome />

      <section className="section-padding">
        <div className="container-premium">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-2xl bg-(--text-color) p-8 md:p-12 text-center"
          >
            <div className="absolute inset-0 opacity-20">
              <img src="/Hero1.png" alt="" className="w-full h-full object-cover" loading="lazy" />
            </div>
            <div className="relative z-10 max-w-lg mx-auto">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
                ابدأ التسوق الآن
              </h2>
              <p className="text-white/80 text-sm md:text-base mb-6">
                آلاف المنتجات الطازجة في انتظارك مع توصيل سريع لباب منزلك
              </p>
              <Link href="/productDetails/all/all" className="btn-primary">
                تصفح جميع المنتجات
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Newsletter />
    </>
  );
}

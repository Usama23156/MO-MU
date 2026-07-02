"use client";

import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchCategories } from "@/store/categorySlice";
import type { RootState, AppDispatch } from "@/store/store";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation, Autoplay } from "swiper/modules";
import Link from "next/link";
import { motion } from "framer-motion";
import SectionHeader from "@/_component/ui/SectionHeader";
import { CategorySkeleton } from "@/_component/ui/Skeleton";

export default function page() {
  const dispatch = useDispatch<AppDispatch>();
  const { data: categories, loading } = useSelector(
    (state: RootState) => state.categories
  );

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  return (
    <section className="section-padding">
      <div className="container-premium">
        <SectionHeader
          title="تسوق حسب القسم"
          subtitle="اختر من بين مجموعة واسعة من الأقسام"
          viewAllHref="/category"
        />

        {loading ? (
          <CategorySkeleton />
        ) : categories.length === 0 ? (
          <div className="text-center py-12 text-(--text-muted)">لا توجد أقسام متاحة</div>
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
            autoplay={{ delay: 3500, disableOnInteraction: false }}
            className="category-swiper pb-4"
          >
            {categories.map((category, i) => (
              <SwiperSlide key={category.id}>
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    href={`/productDetails/category/${category.id.toString()}`}
                    className="card-premium flex flex-col items-center p-4 md:p-5 group h-full"
                  >
                    <div className="w-full aspect-square bg-(--surface) rounded-xl overflow-hidden flex items-center justify-center p-3 mb-3">
                      <img
                        src={category.image ?? "/hero1.jpg"}
                        alt={category.name}
                        loading="lazy"
                        className="object-contain w-full h-full max-h-24 md:max-h-28 group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <p className="text-sm md:text-base font-semibold text-(--text-color) text-center group-hover:text-(--bg-color) transition-colors">
                      {category.name}
                    </p>
                  </Link>
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>
        )}
      </div>
    </section>
  );
}

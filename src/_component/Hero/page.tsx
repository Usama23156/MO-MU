"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import Link from "next/link";
import { motion } from "framer-motion";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const slides = [
  {
    image: "/Hero1.png",
    badge: "عرض حصري",
    discount: "20% خصم",
    title: "فقط على",
    highlight: "طلبات الأونلاين",
    cta: "اطلب الآن",
  },
  {
    image: "/hero2.png",
    badge: "توصيل مجاني",
    discount: "للطلبات فوق 500 ج.م",
    title: "منتجات طازجة",
    highlight: "توصل لباب بيتك",
    cta: "تسوق الآن",
  },
];

const page = () => {
  return (
    <section className="pt-16" aria-label="العروض الرئيسية">
      <div className="relative overflow-hidden">
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={0}
          slidesPerView={1}
          navigation
          pagination={{ clickable: true }}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          className="hero-swiper w-full"
        >
          {slides.map((slide, index) => (
            <SwiperSlide key={index} className="relative">
              <div className="absolute inset-0">
                <img
                  loading={index === 0 ? "eager" : "lazy"}
                  src={slide.image}
                  alt={slide.highlight}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-l from-black/60 via-black/30 to-transparent" />
              </div>

              <div className="relative z-10 container-premium h-full flex items-center py-12">
                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="max-w-xl"
                >
                  <div className="flex flex-wrap gap-2 mb-5">
                    <span className="inline-flex items-center bg-white/20 backdrop-blur-sm text-white text-xs md:text-sm font-medium px-3 py-1.5 rounded-full border border-white/20">
                      {slide.badge}
                    </span>
                    <span className="inline-flex items-center bg-(--bg-color) text-white text-xs md:text-sm font-bold px-3 py-1.5 rounded-full shadow-lg">
                      {slide.discount}
                    </span>
                  </div>

                  <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-3 leading-tight">
                    {slide.title}
                    <br />
                    <span className="text-orange-300">{slide.highlight}</span>
                  </h1>

                  <p className="text-white/80 text-sm md:text-base mb-8 max-w-md leading-relaxed">
                    اكتشف تشكيلة واسعة من المنتجات الطازجة بأفضل الأسعار مع توصيل سريع لجميع المناطق
                  </p>

                  <Link href="/productDetails/all/all">
                    <button className="btn-primary text-base px-8 py-3.5 shadow-xl hover:shadow-2xl">
                      {slide.cta}
                    </button>
                  </Link>
                </motion.div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default page;

"use client";

import { motion } from "framer-motion";
import type { product } from "@/types/products";
import { IoHeartOutline } from "react-icons/io5";

interface ProductCardProps {
  item: product;
  onClick: (item: product) => void;
  index?: number;
}

export default function ProductCard({ item, onClick, index = 0 }: ProductCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35, delay: index * 0.05 }}
      whileHover={{ y: -4 }}
      onClick={() => onClick(item)}
      className="group card-premium flex flex-col cursor-pointer overflow-hidden h-full"
      role="button"
      tabIndex={0}
      aria-label={`عرض تفاصيل ${item.name}`}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick(item);
        }
      }}
    >
      <div className="relative p-3 pb-0">
        {item.sale && (
          <span className="absolute top-4 right-4 z-10 bg-red-500 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-sm">
            عرض
          </span>
        )}
        <button
          type="button"
          onClick={(e) => e.stopPropagation()}
          className="absolute top-4 left-4 z-10 w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all shadow-sm"
          aria-label="إضافة للمفضلة"
        >
          <IoHeartOutline size={16} />
        </button>
        <div className="aspect-square bg-(--surface) rounded-xl overflow-hidden flex items-center justify-center p-3">
          <img
            src={item.image}
            alt={item.name}
            loading="lazy"
            className="object-contain w-full h-full group-hover:scale-105 transition-transform duration-300"
          />
        </div>
      </div>

      <div className="flex flex-col flex-1 p-4 pt-3">
        <h3 className="text-sm font-semibold text-(--text-color) line-clamp-2 min-h-[2.5rem] leading-snug">
          {item.name}
        </h3>

        <div className="flex items-center gap-1 mt-2 mb-3">
          <div className="flex text-amber-400 text-xs" aria-label="تقييم 4 من 5">
            {"★★★★☆"}
          </div>
          <span className="text-xs text-(--text-muted)">(4.0)</span>
        </div>

        <div className="mt-auto flex items-center justify-between gap-2">
          <div className="flex items-baseline gap-1.5">
            <span className="text-base md:text-lg font-bold text-(--bg-color)">
              {item.price}
            </span>
            <span className="text-xs text-(--text-muted)">ج.م</span>
          </div>
        </div>

        <button
          type="button"
          className="mt-3 w-full py-2.5 text-sm font-semibold bg-(--bg-color) text-white rounded-xl opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-200 hover:bg-(--sec-color)"
          onClick={(e) => {
            e.stopPropagation();
            onClick(item);
          }}
        >
          أضف إلى السلة
        </button>
      </div>
    </motion.article>
  );
}

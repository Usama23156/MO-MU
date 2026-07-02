"use client";

import { motion } from "framer-motion";
import Link from "next/link";

interface PromoBannerProps {
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  imageSrc?: string;
  variant?: "primary" | "secondary";
}

export default function PromoBanner({
  title,
  subtitle,
  ctaLabel,
  ctaHref,
  imageSrc = "/offer1.jpg",
  variant = "primary",
}: PromoBannerProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`relative overflow-hidden rounded-2xl ${
        variant === "primary"
          ? "bg-linear-to-br from-orange-50 to-orange-100/50"
          : "bg-(--surface)"
      } border border-(--border-light)`}
    >
      <div className="flex flex-col md:flex-row items-center gap-6 p-6 md:p-10">
        <div className="flex-1 text-center md:text-right order-2 md:order-1">
          <span className="inline-block text-xs font-bold text-(--bg-color) bg-orange-100 px-3 py-1 rounded-full mb-3">
            عرض محدود
          </span>
          <h3 className="text-xl md:text-2xl font-bold text-(--text-color) mb-2">{title}</h3>
          <p className="text-sm md:text-base text-(--text-muted) mb-5 max-w-sm">{subtitle}</p>
          <Link href={ctaHref} className="btn-primary">
            {ctaLabel}
          </Link>
        </div>
        <div className="flex-1 order-1 md:order-2">
          <img
            src={imageSrc}
            alt=""
            loading="lazy"
            className="w-full max-h-48 md:max-h-56 object-contain mx-auto"
          />
        </div>
      </div>
    </motion.div>
  );
}

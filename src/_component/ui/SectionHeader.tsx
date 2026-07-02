"use client";

import { motion } from "framer-motion";
import Link from "next/link";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  viewAllHref?: string;
  viewAllLabel?: string;
}

export default function SectionHeader({
  title,
  subtitle,
  viewAllHref,
  viewAllLabel = "عرض الكل",
}: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="flex items-end justify-between mb-6 md:mb-8"
    >
      <div>
        <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-(--text-color)">
          {title}
        </h2>
        {subtitle && (
          <p className="text-sm md:text-base text-(--text-muted) mt-1">
            {subtitle}
          </p>
        )}
      </div>
      {viewAllHref && (
        <Link
          href={viewAllHref}
          className="text-sm font-semibold text-(--bg-color) hover:text-(--sec-color) transition-colors whitespace-nowrap"
        >
          {viewAllLabel} ←
        </Link>
      )}
    </motion.div>
  );
}

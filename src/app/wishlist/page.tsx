"use client";

import EmptyState from "@/_component/ui/EmptyState";
import { IoHeartOutline } from "react-icons/io5";
import Link from "next/link";

export default function WishlistPage() {
  return (
    <div className="pt-24 md:pt-28 pb-16">
      <div className="container-premium max-w-lg">
        <h1 className="text-2xl md:text-3xl font-bold text-(--text-color) mb-6 text-center">
          قائمة المفضلة
        </h1>
        <div className="card-premium">
          <EmptyState
            icon={<IoHeartOutline size={32} />}
            title="قائمة المفضلة فارغة"
            description="احفظ منتجاتك المفضلة هنا للوصول إليها بسرعة لاحقاً."
            actionLabel="تصفح المنتجات"
            actionHref="/productDetails/all/all"
          />
        </div>
      </div>
    </div>
  );
}

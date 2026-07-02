import React, { useMemo, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "@/store/productsSlice";
import type { RootState, AppDispatch } from "@/store/store";
import type { product } from "@/types/products";
import ProductPopp from "@/_component/productPopp/page";
import Link from "next/link";
import { motion } from "framer-motion";
import SectionHeader from "@/_component/ui/SectionHeader";
import ProductCard from "@/_component/ui/ProductCard";
import { ProductGridSkeleton } from "@/_component/ui/Skeleton";

function page() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);

  const openModal = (item: any) => {
    setSelectedProduct(item);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedProduct(null);
  };

  const { products, loading } = useSelector((state: RootState) => state.products);
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const filteredProducts = useMemo(() => {
    if (!products || products.length === 0) return [];
    return products.filter((p) => p.sale === true).slice(0, 4);
  }, [products]);

  return (
    <section className="section-padding bg-(--surface)">
      <div className="container-premium">
        <SectionHeader
          title="عروض اليوم"
          subtitle="خصومات حصرية لفترة محدودة"
          viewAllHref="/productDetails/sales/all"
        />

        <div className="grid lg:grid-cols-[280px_1fr] gap-6 lg:gap-8 items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="card-premium overflow-hidden promo-gradient p-6 md:p-8 text-white hidden lg:flex flex-col justify-between min-h-[320px]"
          >
            <div>
              <span className="inline-block bg-white/20 backdrop-blur-sm text-xs font-bold px-3 py-1 rounded-full mb-4">
                خصم يصل إلى 30%
              </span>
              <h3 className="text-2xl font-bold mb-2">عروض لا تُفوّت</h3>
              <p className="text-white/80 text-sm leading-relaxed">
                وفّر أكثر على مشترياتك اليومية من منتجاتنا المختارة
              </p>
            </div>
            <Link href="/productDetails/sales/all" className="btn-secondary mt-6 w-fit">
              عرض جميع العروض
            </Link>
          </motion.div>

          {loading ? (
            <ProductGridSkeleton count={4} />
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
              {filteredProducts.map((item: product, i) => (
                <ProductCard key={item.id} item={item} onClick={openModal} index={i} />
              ))}
            </div>
          )}
        </div>

        <div className="lg:hidden mt-6 text-center">
          <Link href="/productDetails/sales/all" className="btn-primary">
            عرض جميع العروض
          </Link>
        </div>
      </div>

      {isModalOpen && (
        <ProductPopp isOpen={isModalOpen} onClose={closeModal} product={selectedProduct} />
      )}
    </section>
  );
}

export default page;

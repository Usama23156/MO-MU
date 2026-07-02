"use client";

import React, { useState, useMemo, useEffect } from "react";
import ProductPopp from "@/_component/productPopp/page";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "@/store/productsSlice";
import { fetchCategories } from "@/store/categorySlice";
import { fetchBrands } from "@/store/brandsSlice";
import type { RootState, AppDispatch } from "@/store/store";
import type { product } from "@/types/products";
import { useParams } from "next/navigation";
import Link from "next/link";
import { FaListUl, FaTags } from "react-icons/fa";
import Loading from "@/_component/loading/page";
import ProductCard from "@/_component/ui/ProductCard";
import EmptyState from "@/_component/ui/EmptyState";
import { motion, AnimatePresence } from "framer-motion";
import { IoGridOutline } from "react-icons/io5";

function Page() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const dispatch = useDispatch<AppDispatch>();
  const [showCategories, setShowCategories] = useState(false);
  const [showBrands, setShowBrands] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const { data: categories } = useSelector((state: RootState) => state.categories);
  const { data: brands } = useSelector((state: RootState) => state.brands);
  const { products, loading } = useSelector((state: RootState) => state.products);
  const params = useParams();
  const type = params.type as string;
  const id = params.id as string;

  useEffect(() => {
    dispatch(fetchCategories());
    dispatch(fetchBrands());
    dispatch(fetchProducts());
  }, [dispatch]);

  const openModal = (item: any) => {
    setSelectedProduct(item);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedProduct(null);
  };

  const filteredProducts = useMemo(() => {
    if (!products) return [];

    if (type === "category") {
      return products.filter((p) => p.category_id.toString() === id);
    }

    if (type === "brand") {
      return products.filter((p) => p.brand_id?.toString() === id);
    }

    if (type === "sales") {
      return products.filter((p) => p.sale === true);
    }

    if (type === "all") {
      return products;
    }

    return [];
  }, [products, type, id]);

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    return filteredProducts.slice(start, end);
  }, [filteredProducts, currentPage]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentPage]);

  const pageTitle = useMemo(() => {
    if (type === "sales") return "العروض";
    if (type === "all") return "جميع المنتجات";
    if (type === "category") {
      const cat = categories.find((c) => c.id.toString() === id);
      return cat?.name ?? "القسم";
    }
    if (type === "brand") {
      const brand = brands.find((b) => b.id.toString() === id);
      return brand?.name ?? "الشركة";
    }
    return "المنتجات";
  }, [type, id, categories, brands]);

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="pt-20 md:pt-24 pb-16">
      <div className="fixed top-28 md:top-32 left-4 flex flex-col gap-2 z-40">
        <button
          onClick={() => {
            setShowCategories(!showCategories);
            setShowBrands(false);
          }}
          className="w-11 h-11 bg-white border border-(--border) text-(--bg-color) rounded-xl shadow-md flex items-center justify-center hover:shadow-lg transition-shadow cursor-pointer"
          aria-label="عرض الأقسام"
          aria-expanded={showCategories}
        >
          <FaListUl size={18} />
        </button>

        <button
          onClick={() => {
            setShowBrands(!showBrands);
            setShowCategories(false);
          }}
          className="w-11 h-11 bg-white border border-(--border) text-(--bg-color) rounded-xl shadow-md flex items-center justify-center hover:shadow-lg transition-shadow cursor-pointer"
          aria-label="عرض الشركات"
          aria-expanded={showBrands}
        >
          <FaTags size={18} />
        </button>
      </div>

      <AnimatePresence>
        {showCategories && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/30 z-40"
              onClick={() => setShowCategories(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25 }}
              className="fixed right-0 top-0 h-full w-[min(300px,85vw)] bg-white z-50 shadow-2xl overflow-y-auto pt-24 px-5 pb-8"
            >
              <h3 className="font-bold text-lg text-(--text-color) mb-4">الأقسام</h3>
              <ul className="flex flex-col gap-1">
                <li>
                  <Link
                    href="/productDetails/all/all"
                    onClick={() => setShowCategories(false)}
                    className="block px-4 py-2.5 rounded-lg text-sm font-medium text-(--text-color) hover:bg-orange-50 hover:text-(--bg-color) transition-colors"
                  >
                    الكل
                  </Link>
                </li>
                <li>
                  <Link
                    href="/productDetails/sales/all"
                    onClick={() => setShowCategories(false)}
                    className="block px-4 py-2.5 rounded-lg text-sm font-medium text-(--text-color) hover:bg-orange-50 hover:text-(--bg-color) transition-colors"
                  >
                    العروض
                  </Link>
                </li>
                {categories.map((category) => (
                  <li key={category.id}>
                    <Link
                      href={`/productDetails/category/${category.id}`}
                      onClick={() => setShowCategories(false)}
                      className="block px-4 py-2.5 rounded-lg text-sm font-medium text-(--text-color) hover:bg-orange-50 hover:text-(--bg-color) transition-colors"
                    >
                      {category.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showBrands && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/30 z-40"
              onClick={() => setShowBrands(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25 }}
              className="fixed right-0 top-0 h-full w-[min(300px,85vw)] bg-white z-50 shadow-2xl overflow-y-auto pt-24 px-5 pb-8"
            >
              <h3 className="font-bold text-lg text-(--text-color) mb-4">الشركات</h3>
              <ul className="flex flex-col gap-1">
                {brands.map((brand) => (
                  <li key={brand.id}>
                    <Link
                      href={`/productDetails/brand/${brand.id}`}
                      onClick={() => setShowBrands(false)}
                      className="block px-4 py-2.5 rounded-lg text-sm font-medium text-(--text-color) hover:bg-orange-50 hover:text-(--bg-color) transition-colors"
                    >
                      {brand.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <div className="container-premium">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-2xl md:text-3xl font-bold text-(--text-color)">{pageTitle}</h1>
          <p className="text-sm text-(--text-muted) mt-1">
            {filteredProducts.length} منتج متاح
          </p>
        </motion.div>

        {filteredProducts.length === 0 ? (
          <EmptyState
            icon={<IoGridOutline size={32} />}
            title="لا توجد منتجات"
            description="لم نجد منتجات في هذا القسم حالياً. جرّب تصفح أقسام أخرى."
            actionLabel="تصفح جميع المنتجات"
            actionHref="/productDetails/all/all"
          />
        ) : (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-5">
              {paginatedProducts.map((item: product, i) => (
                <ProductCard key={item.id} item={item} onClick={openModal} index={i} />
              ))}
            </div>

            {totalPages > 1 && (
              <nav
                className="flex justify-center items-center gap-2 mt-10 flex-wrap"
                aria-label="التنقل بين الصفحات"
              >
                <button
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage((p) => p - 1)}
                  className="px-4 py-2 rounded-xl border border-(--border) text-sm font-medium text-(--text-color) hover:border-(--bg-color) disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  السابق
                </button>

                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    aria-current={currentPage === page ? "page" : undefined}
                    className={`w-10 h-10 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                      currentPage === page
                        ? "bg-(--bg-color) text-white shadow-md"
                        : "border border-(--border) text-(--text-color) hover:border-(--bg-color)"
                    }`}
                  >
                    {page}
                  </button>
                ))}

                <button
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage((p) => p + 1)}
                  className="px-4 py-2 rounded-xl border border-(--border) text-sm font-medium text-(--text-color) hover:border-(--bg-color) disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  التالي
                </button>
              </nav>
            )}
          </>
        )}
      </div>

      {isModalOpen && (
        <ProductPopp isOpen={isModalOpen} onClose={closeModal} product={selectedProduct} />
      )}
    </div>
  );
}

export default Page;

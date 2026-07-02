"use client";

import React, { useState } from "react";
import { FaSearch } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import EmptyState from "@/_component/ui/EmptyState";
import { IoSearchOutline } from "react-icons/io5";

interface SearchBarProps {
  isScrolled?: boolean;
}

function page({ isScrolled = false }: SearchBarProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults] = useState([]);
  const [showSearch, setShowSearch] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setShowSearch(!showSearch)}
        className="md:hidden w-10 h-10 flex items-center justify-center rounded-xl text-(--bg-color) hover:bg-orange-50 transition-colors cursor-pointer"
        aria-label="البحث"
        aria-expanded={showSearch}
      >
        <FaSearch size={18} />
      </button>

      <div
        className={`${
          showSearch
            ? "fixed inset-x-4 top-20 z-50 md:static md:inset-auto"
            : "hidden md:block"
        } md:relative md:w-56 lg:w-72`}
      >
        <div className="relative">
          <FaSearch
            className="absolute right-3 top-1/2 -translate-y-1/2 text-(--text-muted) pointer-events-none"
            size={14}
            aria-hidden
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="ابحث عن منتج..."
            className="input-premium pr-10 py-2 text-sm w-full shadow-sm"
            aria-label="البحث عن منتج"
          />
        </div>

        <AnimatePresence>
          {searchQuery && searchResults.length === 0 && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="absolute top-full left-0 right-0 mt-2 bg-white border border-(--border) rounded-xl shadow-lg z-50 overflow-hidden"
            >
              <div className="py-6 px-4">
                <EmptyState
                  icon={<IoSearchOutline size={32} />}
                  title="لا توجد نتائج"
                  description={`لم نجد منتجات تطابق "${searchQuery}". جرّب كلمات بحث مختلفة.`}
                  actionLabel="تصفح المنتجات"
                  actionHref="/productDetails/all/all"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default page;

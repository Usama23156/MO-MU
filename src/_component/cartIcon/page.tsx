"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSelector } from "react-redux";
import { IoCartOutline } from "react-icons/io5";
import { motion, AnimatePresence } from "framer-motion";

interface CartIconProps {
  isScrolled?: boolean;
}

function Page({ isScrolled = false }: CartIconProps) {
  const [isClient, setIsClient] = useState(false);
  const cartItems = useSelector((state: any) => state.cart.products);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const totalItems = useMemo(() => {
    if (!isClient) return 0;
    return cartItems.reduce((total: number, item: any) => total + item.count, 0);
  }, [cartItems, isClient]);

  return (
    <Link href="/cart" aria-label={`السلة - ${totalItems} منتج`}>
      <div className="relative w-10 h-10 flex items-center justify-center rounded-xl text-(--bg-color) hover:bg-orange-50 transition-colors">
        <IoCartOutline size={24} />
        <AnimatePresence>
          {isClient && totalItems > 0 && (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              className="absolute -top-1 -left-1 min-w-5 h-5 px-1 bg-(--bg-color) text-white text-[10px] font-bold rounded-full flex items-center justify-center"
            >
              {totalItems}
            </motion.span>
          )}
        </AnimatePresence>
      </div>
    </Link>
  );
}

export default Page;

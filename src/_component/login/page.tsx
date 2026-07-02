"use client";

import React, { useEffect, useRef, useState } from "react";
import { FaRegCircleUser } from "react-icons/fa6";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

interface LoginProps {
  isScrolled?: boolean;
}

function page({ isScrolled = false }: LoginProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setDropdownOpen(!dropdownOpen)}
        className="w-10 h-10 flex items-center justify-center rounded-xl text-(--bg-color) hover:bg-orange-50 transition-colors cursor-pointer"
        aria-label="حسابي"
        aria-expanded={dropdownOpen}
        aria-haspopup="true"
      >
        <FaRegCircleUser size={22} />
      </button>

      <AnimatePresence>
        {dropdownOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute left-0 mt-2 w-44 bg-white border border-(--border) shadow-lg rounded-xl z-50 overflow-hidden"
            role="menu"
          >
            <Link
              href="/login"
              onClick={() => setDropdownOpen(false)}
              className="block px-4 py-3 text-sm font-medium text-(--text-color) hover:bg-orange-50 hover:text-(--bg-color) transition-colors"
              role="menuitem"
            >
              تسجيل الدخول
            </Link>
            <Link
              href="/Signup"
              onClick={() => setDropdownOpen(false)}
              className="block px-4 py-3 text-sm font-medium text-(--text-color) hover:bg-orange-50 hover:text-(--bg-color) transition-colors border-t border-(--border-light)"
              role="menuitem"
            >
              إنشاء حساب
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default page;

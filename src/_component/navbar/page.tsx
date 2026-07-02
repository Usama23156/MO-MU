"use client";

import React, { useEffect, useState } from "react";
import { faBars, faXmark } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import CartIcon from "@/_component/cartIcon/page";
import SearchBar from "@/_component/searchBar/page";
import Login from "@/_component/login/page";

const navLinks = [
  { href: "/", label: "الرئيسية" },
  { href: "/category", label: "الأقسام" },
  { href: "/productDetails/sales/all", label: "العروض" },
  { href: "/brands", label: "الشركات" },
  { href: "/about", label: "من نحن" },
];

const page = () => {
  const [scrollPosition, setscrollPosition] = useState(0);
  const [open, setOpen] = useState(false);
  const isScrolled = scrollPosition > 50;

  useEffect(() => {
    const handelScroll = () => setscrollPosition(window.scrollY);
    window.addEventListener("scroll", handelScroll, { passive: true });
    return () => window.removeEventListener("scroll", handelScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <header className="fixed z-1000 right-0 top-0 w-full">
      <nav
        className={`transition-all duration-300 ${
          isScrolled ? "navbar-scrolled" : "bg-white/80 backdrop-blur-md"
        }`}
        aria-label="التنقل الرئيسي"
      >
        <div className="container-premium flex items-center justify-between py-3 md:py-4 gap-4">
          <Link
            href="/"
            className="flex items-center gap-2 shrink-0"
            aria-label="الصفحة الرئيسية"
          >
            <img src="/logo.png" alt="M&M سوبر ماركت" className="max-w-16 md:max-w-20 rounded-xl" />
          </Link>

          <ul className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
                    isScrolled
                      ? "text-(--text-color) hover:text-(--bg-color) hover:bg-orange-50"
                      : "text-(--text-color) hover:text-(--bg-color) hover:bg-orange-50"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2 md:gap-3">
            <SearchBar isScrolled={isScrolled} />
            <CartIcon isScrolled={isScrolled} />
            <Login isScrolled={isScrolled} />

            <button
              onClick={() => setOpen(!open)}
              className="lg:hidden w-10 h-10 flex items-center justify-center rounded-xl text-(--bg-color) hover:bg-orange-50 transition-colors cursor-pointer"
              aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
              aria-expanded={open}
            >
              <FontAwesomeIcon icon={open ? faXmark : faBars} />
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 z-40 lg:hidden"
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ opacity: 0, x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="fixed top-0 right-0 h-full w-[min(320px,85vw)] bg-white z-50 lg:hidden shadow-2xl"
            >
              <div className="p-6 pt-20">
                <ul className="flex flex-col gap-1">
                  {navLinks.map((link, i) => (
                    <motion.li
                      key={link.href}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => setOpen(false)}
                        className="block px-4 py-3 rounded-xl text-base font-semibold text-(--text-color) hover:bg-orange-50 hover:text-(--bg-color) transition-colors"
                      >
                        {link.label}
                      </Link>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
};

export default page;

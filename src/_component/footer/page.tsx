import React from "react";
import Link from "next/link";
import { IoIosCall } from "react-icons/io";
import { FaLocationDot } from "react-icons/fa6";
import { IoLogoFacebook, IoLogoInstagram } from "react-icons/io5";

const footerLinks = [
  { href: "/", label: "الرئيسية" },
  { href: "/category", label: "الأقسام" },
  { href: "/productDetails/sales/all", label: "العروض" },
  { href: "/brands", label: "الشركات" },
  { href: "/about", label: "من نحن" },
];

const page = () => {
  return (
    <footer className="bg-(--text-color) text-white mt-auto" role="contentinfo">
      <div className="container-premium py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <Link href="/" className="inline-flex items-center gap-2 mb-4">
              <img src="/logo.png" alt="M&M" className="max-w-14 rounded-xl" />
            </Link>
            <p className="text-white/70 text-sm leading-relaxed max-w-xs">
              سوبر ماركت أونلاين يوفر لك أفضل المنتجات الطازجة بأسعار منافسة مع توصيل سريع لباب منزلك.
            </p>
          </div>

          <div>
            <h3 className="font-bold text-base mb-4">روابط سريعة</h3>
            <ul className="space-y-2.5">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 hover:text-(--bg-color) transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-base mb-4 flex items-center gap-2">
              <FaLocationDot className="text-(--bg-color)" />
              فروعنا
            </h3>
            <address className="not-italic text-sm text-white/70 space-y-1">
              <p>المنشية</p>
              <p>مدينة طيبة</p>
            </address>
          </div>

          <div>
            <h3 className="font-bold text-base mb-4 flex items-center gap-2">
              <IoIosCall className="text-(--bg-color)" />
              تواصل معنا
            </h3>
            <div className="text-sm text-white/70 space-y-1">
              <p>
                <a href="tel:01082277365" className="hover:text-(--bg-color) transition-colors">
                  01082277365
                </a>
              </p>
              <p>
                <a href="mailto:m&m@gmail.com" className="hover:text-(--bg-color) transition-colors">
                  m&m@gmail.com
                </a>
              </p>
            </div>

            <div className="flex items-center gap-3 mt-5">
              <Link
                href=""
                aria-label="فيسبوك"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-(--bg-color) transition-colors"
              >
                <IoLogoFacebook size={20} />
              </Link>
              <Link
                href=""
                aria-label="انستجرام"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-(--bg-color) transition-colors"
              >
                <IoLogoInstagram size={20} />
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-10 pt-6 text-center text-sm text-white/50">
          <p>© {new Date().getFullYear()} M&M سوبر ماركت. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  );
};

export default page;

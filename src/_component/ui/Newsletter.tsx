"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { IoMailOutline } from "react-icons/io5";

export default function Newsletter() {
  const [email, setEmail] = useState("");

  return (
    <section className="section-padding bg-(--surface)" aria-labelledby="newsletter-heading">
      <div className="container-premium">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-2xl promo-gradient p-8 md:p-12 lg:p-16"
        >
          <div className="absolute inset-0 opacity-10">
            <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-white" />
            <div className="absolute -bottom-16 -left-16 w-48 h-48 rounded-full bg-white" />
          </div>

          <div className="relative z-10 max-w-2xl mx-auto text-center">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-sm mb-6">
              <IoMailOutline className="text-white text-2xl" />
            </div>
            <h2 id="newsletter-heading" className="text-2xl md:text-3xl font-bold text-white mb-3">
              اشترك في نشرتنا البريدية
            </h2>
            <p className="text-white/85 mb-8 text-sm md:text-base">
              احصل على أحدث العروض والخصومات الحصرية مباشرة في بريدك الإلكتروني
            </p>
            <form
              className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="أدخل بريدك الإلكتروني"
                className="input-premium flex-1 border-0 shadow-lg"
                aria-label="البريد الإلكتروني"
              />
              <button type="submit" className="btn-secondary shrink-0 shadow-lg">
                اشترك الآن
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

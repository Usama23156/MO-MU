"use client";

import { motion } from "framer-motion";
import { IoCarOutline, IoShieldCheckmarkOutline, IoTimeOutline, IoWalletOutline } from "react-icons/io5";

const features = [
  { icon: IoCarOutline, title: "توصيل سريع", desc: "خلال 24 ساعة" },
  { icon: IoShieldCheckmarkOutline, title: "جودة مضمونة", desc: "منتجات طازجة" },
  { icon: IoWalletOutline, title: "أسعار منافسة", desc: "أفضل العروض" },
  { icon: IoTimeOutline, title: "دعم 24/7", desc: "خدمة عملاء متميزة" },
];

export default function FeaturesBar() {
  return (
    <section className="section-padding border-y border-(--border-light) bg-white" aria-label="مميزات المتجر">
      <div className="container-premium">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col items-center text-center gap-3"
            >
              <div className="w-12 h-12 rounded-xl bg-orange-50 flex items-center justify-center text-(--bg-color)">
                <feature.icon size={24} />
              </div>
              <div>
                <h3 className="font-bold text-sm md:text-base text-(--text-color)">{feature.title}</h3>
                <p className="text-xs md:text-sm text-(--text-muted) mt-0.5">{feature.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

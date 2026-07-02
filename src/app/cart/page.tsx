"use client";

import CartItem from "@/_component/CartItem/page";
import React, { useMemo, useState } from "react";
import { useSelector } from "react-redux";
import Link from "next/link";
import { motion } from "framer-motion";
import EmptyState from "@/_component/ui/EmptyState";
import { IoCartOutline, IoPricetagOutline } from "react-icons/io5";

const Page = () => {
  const items = useSelector((state: any) => state.cart.products);
  const [couponCode, setCouponCode] = useState("");

  const totalPrice = useMemo(() => {
    let totalNumbers = 0;
    items.forEach((object: any) => {
      totalNumbers += object.totalPrice;
    });
    return totalNumbers;
  }, [items]);

  const itemCount = useMemo(() => {
    return items.reduce((sum: number, item: any) => sum + item.count, 0);
  }, [items]);

  return (
    <div className="pt-24 md:pt-28 pb-16">
      <div className="container-premium max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-2xl md:text-3xl font-bold text-(--text-color)">سلة التسوق</h1>
          {items.length > 0 && (
            <p className="text-sm text-(--text-muted) mt-1">{itemCount} منتج في السلة</p>
          )}
        </motion.div>

        {items.length < 1 ? (
          <div className="card-premium">
            <EmptyState
              icon={<IoCartOutline size={32} />}
              title="سلتك فارغة"
              description="لم تضف أي منتجات بعد. ابدأ التسوق واكتشف تشكيلتنا الواسعة من المنتجات الطازجة."
              actionLabel="ابدأ التسوق"
              actionHref="/productDetails/all/all"
            />
          </div>
        ) : (
          <div className="grid lg:grid-cols-[1fr_340px] gap-6 lg:gap-8 items-start">
            <motion.div
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              className="card-premium divide-y divide-(--border-light) overflow-hidden"
            >
              {items?.map((item: any, i: number) => (
                <motion.div
                  key={item.product.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <CartItem data={item} />
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              className="card-premium p-5 md:p-6 lg:sticky lg:top-28"
            >
              <h2 className="font-bold text-lg text-(--text-color) mb-5">ملخص الطلب</h2>

              <div className="mb-5">
                <label htmlFor="coupon" className="text-sm font-medium text-(--text-color) mb-2 flex items-center gap-2">
                  <IoPricetagOutline className="text-(--bg-color)" />
                  كود الخصم
                </label>
                <div className="flex gap-2">
                  <input
                    id="coupon"
                    type="text"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    placeholder="أدخل الكود"
                    className="input-premium flex-1 text-sm"
                  />
                  <button className="btn-secondary text-sm px-4 shrink-0">تطبيق</button>
                </div>
              </div>

              <div className="space-y-3 py-4 border-t border-b border-(--border-light) mb-5">
                <div className="flex justify-between text-sm">
                  <span className="text-(--text-muted)">المجموع الفرعي</span>
                  <span className="font-medium">{totalPrice.toFixed(2)} ج.م</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-(--text-muted)">التوصيل</span>
                  <span className="font-medium text-green-600">مجاني</span>
                </div>
              </div>

              <div className="flex justify-between items-center mb-6">
                <span className="font-bold text-(--text-color)">الإجمالي</span>
                <span className="text-xl font-extrabold text-(--bg-color)">
                  {totalPrice.toFixed(2)} ج.م
                </span>
              </div>

              <div className="flex flex-col gap-3">
                <Link href="/checkout" className="btn-primary w-full text-center">
                  تأكيد الطلب
                </Link>
                <Link href="/productDetails/all/all" className="btn-secondary w-full text-center">
                  متابعة التسوق
                </Link>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Page;

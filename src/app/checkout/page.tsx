"use client";

import React, { useMemo, useState } from "react";
import { useSelector } from "react-redux";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { IoCheckmarkCircle, IoLocationOutline, IoCardOutline, IoPersonOutline } from "react-icons/io5";

const steps = [
  { id: 1, label: "العنوان", icon: IoLocationOutline },
  { id: 2, label: "الدفع", icon: IoCardOutline },
  { id: 3, label: "التأكيد", icon: IoCheckmarkCircle },
];

export default function CheckoutPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
    notes: "",
    paymentMethod: "cash",
  });

  const items = useSelector((state: any) => state.cart.products);

  const totalPrice = useMemo(() => {
    return items.reduce((sum: number, item: any) => sum + item.totalPrice, 0);
  }, [items]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    } else {
      setIsSuccess(true);
    }
  };

  if (items.length === 0 && !isSuccess) {
    return (
      <div className="pt-28 pb-16 container-premium max-w-lg text-center">
        <h1 className="text-2xl font-bold mb-4">لا توجد منتجات للدفع</h1>
        <p className="text-(--text-muted) mb-6">أضف منتجات إلى سلتك أولاً</p>
        <Link href="/productDetails/all/all" className="btn-primary">
          تصفح المنتجات
        </Link>
      </div>
    );
  }

  if (isSuccess) {
    return (
      <div className="pt-28 pb-16 container-premium max-w-lg">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="card-premium p-8 md:p-12 text-center"
        >
          <div className="w-20 h-20 rounded-full bg-green-50 flex items-center justify-center mx-auto mb-6">
            <IoCheckmarkCircle className="text-green-500" size={48} />
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-(--text-color) mb-3">
            تم تأكيد طلبك!
          </h1>
          <p className="text-(--text-muted) mb-8 leading-relaxed">
            شكراً لطلبك. سيتم التواصل معك قريباً لتأكيد التوصيل.
          </p>
          <Link href="/productDetails/all/all" className="btn-primary">
            متابعة التسوق
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-24 md:pt-28 pb-16">
      <div className="container-premium max-w-5xl">
        <h1 className="text-2xl md:text-3xl font-bold text-(--text-color) mb-8">إتمام الطلب</h1>

        <div className="flex items-center justify-center gap-2 md:gap-4 mb-10">
          {steps.map((step, i) => (
            <React.Fragment key={step.id}>
              <div className="flex flex-col items-center gap-1.5">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                    currentStep >= step.id
                      ? "bg-(--bg-color) text-white"
                      : "bg-(--surface) text-(--text-muted) border border-(--border)"
                  }`}
                >
                  <step.icon size={18} />
                </div>
                <span
                  className={`text-xs font-medium hidden sm:block ${
                    currentStep >= step.id ? "text-(--bg-color)" : "text-(--text-muted)"
                  }`}
                >
                  {step.label}
                </span>
              </div>
              {i < steps.length - 1 && (
                <div
                  className={`h-0.5 w-8 md:w-16 mb-5 ${
                    currentStep > step.id ? "bg-(--bg-color)" : "bg-(--border)"
                  }`}
                />
              )}
            </React.Fragment>
          ))}
        </div>

        <div className="grid lg:grid-cols-[1fr_340px] gap-6 lg:gap-8 items-start">
          <form onSubmit={handleSubmit} className="card-premium p-5 md:p-6">
            <AnimatePresence mode="wait">
              {currentStep === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-4"
                >
                  <h2 className="font-bold text-lg mb-4 flex items-center gap-2">
                    <IoPersonOutline className="text-(--bg-color)" />
                    بيانات التوصيل
                  </h2>
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium mb-1.5">الاسم الكامل</label>
                    <input id="name" name="name" value={formData.name} onChange={handleInputChange} required className="input-premium" />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium mb-1.5">رقم الهاتف</label>
                    <input id="phone" name="phone" type="tel" value={formData.phone} onChange={handleInputChange} required className="input-premium" />
                  </div>
                  <div>
                    <label htmlFor="address" className="block text-sm font-medium mb-1.5">العنوان</label>
                    <input id="address" name="address" value={formData.address} onChange={handleInputChange} required className="input-premium" />
                  </div>
                  <div>
                    <label htmlFor="city" className="block text-sm font-medium mb-1.5">المدينة</label>
                    <input id="city" name="city" value={formData.city} onChange={handleInputChange} required className="input-premium" />
                  </div>
                  <div>
                    <label htmlFor="notes" className="block text-sm font-medium mb-1.5">ملاحظات (اختياري)</label>
                    <textarea id="notes" name="notes" value={formData.notes} onChange={handleInputChange} rows={3} className="input-premium resize-none" />
                  </div>
                </motion.div>
              )}

              {currentStep === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-4"
                >
                  <h2 className="font-bold text-lg mb-4 flex items-center gap-2">
                    <IoCardOutline className="text-(--bg-color)" />
                    طريقة الدفع
                  </h2>
                  <label className="flex items-center gap-3 p-4 border border-(--border) rounded-xl cursor-pointer hover:border-(--bg-color) transition-colors has-checked:border-(--bg-color) has-checked:bg-orange-50">
                    <input type="radio" name="paymentMethod" value="cash" checked={formData.paymentMethod === "cash"} onChange={handleInputChange} className="accent-(--bg-color)" />
                    <div>
                      <p className="font-semibold text-sm">الدفع عند الاستلام</p>
                      <p className="text-xs text-(--text-muted)">ادفع نقداً عند استلام طلبك</p>
                    </div>
                  </label>
                  <label className="flex items-center gap-3 p-4 border border-(--border) rounded-xl cursor-pointer hover:border-(--bg-color) transition-colors has-checked:border-(--bg-color) has-checked:bg-orange-50">
                    <input type="radio" name="paymentMethod" value="card" checked={formData.paymentMethod === "card"} onChange={handleInputChange} className="accent-(--bg-color)" />
                    <div>
                      <p className="font-semibold text-sm">بطاقة ائتمان</p>
                      <p className="text-xs text-(--text-muted)">Visa, Mastercard</p>
                    </div>
                  </label>
                </motion.div>
              )}

              {currentStep === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-4"
                >
                  <h2 className="font-bold text-lg mb-4">مراجعة الطلب</h2>
                  <div className="bg-(--surface) rounded-xl p-4 space-y-2 text-sm">
                    <p><span className="text-(--text-muted)">الاسم:</span> {formData.name}</p>
                    <p><span className="text-(--text-muted)">الهاتف:</span> {formData.phone}</p>
                    <p><span className="text-(--text-muted)">العنوان:</span> {formData.address}, {formData.city}</p>
                    <p><span className="text-(--text-muted)">الدفع:</span> {formData.paymentMethod === "cash" ? "عند الاستلام" : "بطاقة ائتمان"}</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="flex gap-3 mt-6 pt-6 border-t border-(--border-light)">
              {currentStep > 1 && (
                <button type="button" onClick={() => setCurrentStep(currentStep - 1)} className="btn-secondary flex-1">
                  السابق
                </button>
              )}
              <button type="submit" className="btn-primary flex-1">
                {currentStep === 3 ? "تأكيد الطلب" : "التالي"}
              </button>
            </div>
          </form>

          <div className="card-premium p-5 md:p-6 lg:sticky lg:top-28">
            <h2 className="font-bold text-lg mb-4">ملخص الطلب</h2>
            <div className="space-y-3 max-h-60 overflow-y-auto mb-4">
              {items.map((item: any) => (
                <div key={item.product.id} className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-(--surface) rounded-lg flex items-center justify-center p-1 shrink-0">
                    <img src={item.product.image} alt="" className="object-contain w-full h-full" loading="lazy" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium line-clamp-1">{item.product.name}</p>
                    <p className="text-xs text-(--text-muted)">× {item.count}</p>
                  </div>
                  <span className="text-sm font-semibold">{item.totalPrice.toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-(--border-light) pt-4 flex justify-between items-center">
              <span className="font-bold">الإجمالي</span>
              <span className="text-xl font-extrabold text-(--bg-color)">{totalPrice.toFixed(2)} ج.م</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

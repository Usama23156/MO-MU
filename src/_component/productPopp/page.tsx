"use client";

import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addCart } from "@/store/cartSlice";
import { motion, AnimatePresence } from "framer-motion";
import QuantitySelector from "@/_component/ui/QuantitySelector";
import { IoClose, IoCarOutline, IoShieldCheckmarkOutline } from "react-icons/io5";

interface Product {
  id: number;
  image: string;
  name: string;
  price: number;
  descrption: string;
  sale?: boolean;
}

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: Product | null;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, product }) => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state: any) => state.cart.products);
  const [quantity, setQuantity] = useState<number>(0);

  useEffect(() => {
    if (isOpen && product) {
      setQuantity(0);
    }
  }, [isOpen, product]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.addEventListener("keydown", handleEsc);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleEsc);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  if (!isOpen || !product) return null;

  const existingCartItem = cartItems.find((item: any) => item.product.id === product.id);

  const addToCart = () => {
    if (quantity > 0) {
      dispatch(addCart({ product, quantity }));
      setQuantity(0);
      onClose();
    }
  };

  const quantityInCart = existingCartItem ? existingCartItem.count : 0;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-black/50 backdrop-blur-sm p-0 md:p-4"
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-modal-title"
      >
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 40, scale: 0.95 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="bg-white rounded-t-2xl md:rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="sticky top-0 bg-white border-b border-(--border-light) px-4 py-3 flex items-center justify-between z-10">
            <h2 id="product-modal-title" className="font-bold text-lg text-(--text-color)">
              تفاصيل المنتج
            </h2>
            <button
              onClick={onClose}
              className="w-9 h-9 rounded-full bg-(--surface) flex items-center justify-center text-(--text-muted) hover:text-(--text-color) transition-colors cursor-pointer"
              aria-label="إغلاق"
            >
              <IoClose size={20} />
            </button>
          </div>

          <div className="p-4 md:p-6">
            <div className="md:flex gap-6 lg:gap-8">
              <div className="md:w-1/2 mb-4 md:mb-0">
                <div className="image-zoom-container bg-(--surface) aspect-square rounded-2xl flex items-center justify-center p-6">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="object-contain w-full h-full max-h-72"
                  />
                </div>
              </div>

              <div className="md:w-1/2 flex flex-col">
                {product.sale && (
                  <span className="inline-flex self-start bg-red-500 text-white text-xs font-bold px-2.5 py-1 rounded-full mb-3">
                    عرض خاص
                  </span>
                )}

                <h3 className="text-xl md:text-2xl font-bold text-(--text-color) mb-2">
                  {product.name}
                </h3>

                <div className="flex items-center gap-2 mb-4">
                  <div className="flex text-amber-400 text-sm" aria-label="تقييم 4 من 5">
                    ★★★★☆
                  </div>
                  <span className="text-sm text-(--text-muted)">(4.0 تقييم)</span>
                </div>

                <div className="flex items-baseline gap-2 mb-4">
                  <span className="text-2xl md:text-3xl font-extrabold text-(--bg-color)">
                    {product.price}
                  </span>
                  <span className="text-sm text-(--text-muted)">ج.م</span>
                </div>

                <p className="text-sm text-(--text-muted) leading-relaxed mb-6">
                  {product.descrption}
                </p>

                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-3 text-sm text-(--text-muted)">
                    <IoCarOutline className="text-(--bg-color) shrink-0" size={18} />
                    <span>توصيل خلال 24 ساعة</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-(--text-muted)">
                    <IoShieldCheckmarkOutline className="text-(--bg-color) shrink-0" size={18} />
                    <span>جودة مضمونة — استرجاع خلال 7 أيام</span>
                  </div>
                </div>

                {quantityInCart > 0 && (
                  <p className="text-sm text-(--bg-color) font-medium mb-3">
                    {quantityInCart} في السلة حالياً
                  </p>
                )}

                <div className="mt-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <QuantitySelector
                    quantity={quantity}
                    onIncrease={() => setQuantity((q) => q + 1)}
                    onDecrease={() => setQuantity((q) => Math.max(0, q - 1))}
                  />
                  <button
                    onClick={addToCart}
                    disabled={quantity <= 0}
                    className="btn-primary flex-1 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                  >
                    أضف إلى السلة
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default Modal;

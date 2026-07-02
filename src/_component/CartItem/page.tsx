"use client";

import { decrease, increase, removeItem } from "@/store/cartSlice";
import React from "react";
import { useDispatch } from "react-redux";
import QuantitySelector from "@/_component/ui/QuantitySelector";
import { IoTrashOutline } from "react-icons/io5";

export default function page({ data }: { data: any }) {
  const dispatch = useDispatch();

  const increasee = () => dispatch(increase(data.product));
  const decreseItems = () => dispatch(decrease(data.product));
  const remooveItem = () => dispatch(removeItem(data.product));

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-4 md:p-5">
      <div className="flex items-center gap-4 flex-1 min-w-0">
        <div className="w-20 h-20 shrink-0 bg-(--surface) rounded-xl overflow-hidden flex items-center justify-center p-2">
          <img
            src={data.product.image}
            alt={data.product.name}
            className="object-contain w-full h-full"
            loading="lazy"
          />
        </div>
        <div className="min-w-0">
          <p className="font-semibold text-(--text-color) text-sm md:text-base line-clamp-2">
            {data.product.name}
          </p>
          <p className="text-sm text-(--bg-color) font-bold mt-1">
            {data.product.price} ج.م
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between sm:justify-end gap-4 w-full sm:w-auto">
        <QuantitySelector
          quantity={data.count}
          onIncrease={increasee}
          onDecrease={decreseItems}
          size="sm"
        />

        <div className="text-base font-bold text-(--text-color) min-w-[80px] text-left">
          {data.totalPrice.toFixed(2)} ج.م
        </div>

        <button
          onClick={remooveItem}
          className="w-9 h-9 rounded-lg flex items-center justify-center text-red-500 hover:bg-red-50 transition-colors cursor-pointer"
          aria-label={`حذف ${data.product.name}`}
        >
          <IoTrashOutline size={18} />
        </button>
      </div>
    </div>
  );
}

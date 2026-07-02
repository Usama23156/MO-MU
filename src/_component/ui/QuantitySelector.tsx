"use client";

interface QuantitySelectorProps {
  quantity: number;
  onIncrease: () => void;
  onDecrease: () => void;
  disabled?: boolean;
  size?: "sm" | "md";
}

export default function QuantitySelector({
  quantity,
  onIncrease,
  onDecrease,
  disabled = false,
  size = "md",
}: QuantitySelectorProps) {
  const btnSize = size === "sm" ? "w-8 h-8 text-sm" : "w-10 h-10 text-lg";

  return (
    <div
      className="inline-flex items-center gap-1 bg-(--surface) rounded-xl p-1 border border-(--border-light)"
      role="group"
      aria-label="اختيار الكمية"
    >
      <button
        type="button"
        onClick={onDecrease}
        disabled={quantity <= 0 || disabled}
        className={`${btnSize} rounded-lg flex items-center justify-center text-(--text-color) hover:bg-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer`}
        aria-label="تقليل الكمية"
      >
        −
      </button>
      <span
        className={`min-w-[2.5rem] text-center font-semibold text-(--text-color) ${
          size === "sm" ? "text-sm" : "text-base"
        }`}
        aria-live="polite"
      >
        {isNaN(quantity) ? 0 : quantity}
      </span>
      <button
        type="button"
        onClick={onIncrease}
        disabled={disabled}
        className={`${btnSize} rounded-lg flex items-center justify-center text-(--text-color) hover:bg-white disabled:opacity-40 transition-colors cursor-pointer`}
        aria-label="زيادة الكمية"
      >
        +
      </button>
    </div>
  );
}

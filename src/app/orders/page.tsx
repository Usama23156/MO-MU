"use client";

import EmptyState from "@/_component/ui/EmptyState";
import { IoReceiptOutline } from "react-icons/io5";

export default function OrdersPage() {
  return (
    <div className="pt-24 md:pt-28 pb-16">
      <div className="container-premium max-w-lg">
        <h1 className="text-2xl md:text-3xl font-bold text-(--text-color) mb-6 text-center">
          طلباتي
        </h1>
        <div className="card-premium">
          <EmptyState
            icon={<IoReceiptOutline size={32} />}
            title="لا توجد طلبات"
            description="لم تقم بأي طلبات بعد. ابدأ التسوق وستظهر طلباتك هنا."
            actionLabel="ابدأ التسوق"
            actionHref="/productDetails/all/all"
          />
        </div>
      </div>
    </div>
  );
}

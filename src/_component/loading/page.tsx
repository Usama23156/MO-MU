import React from "react";
import { ProductGridSkeleton } from "@/_component/ui/Skeleton";

export default function Loading() {
  return (
    <div className="container-premium pt-28 pb-16" aria-label="جاري التحميل" role="status">
      <div className="flex flex-col items-center gap-6 mb-10">
        <div className="skeleton w-48 h-8 rounded-lg" />
        <div className="skeleton w-72 h-4 rounded-lg" />
      </div>
      <ProductGridSkeleton count={10} />
    </div>
  );
}

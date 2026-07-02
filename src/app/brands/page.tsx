'use client'

import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import type { RootState, AppDispatch } from '@/store/store'
import { fetchBrands } from '@/store/brandsSlice'
import Link from 'next/link'
import Loading from "@/_component/loading/page"
import { motion } from 'framer-motion'
import EmptyState from '@/_component/ui/EmptyState'
import { IoBusinessOutline } from 'react-icons/io5'

export default function Brands() {
  const dispatch = useDispatch<AppDispatch>()
  const { data, loading } = useSelector(
    (state: RootState) => state.brands
  )

  useEffect(() => {
    dispatch(fetchBrands())
  }, [dispatch])

  if (loading) {
    return <Loading />
  }

  if (data.length === 0) {
    return (
      <div className="pt-28 pb-16">
        <div className="container-premium card-premium">
          <EmptyState
            icon={<IoBusinessOutline size={32} />}
            title="لا توجد شركات"
            description="لم يتم إضافة شركات بعد. تحقق لاحقاً."
            actionLabel="العودة للرئيسية"
            actionHref="/"
          />
        </div>
      </div>
    )
  }

  return (
    <div className="pt-24 md:pt-28 pb-16">
      <div className="container-premium">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-2xl md:text-3xl font-bold text-(--text-color)">الشركات</h1>
          <p className="text-sm text-(--text-muted) mt-1">{data.length} شركة شريكة</p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-5">
          {data.map((brand, i) => (
            <motion.div
              key={brand.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
            >
              <Link
                href={`/productDetails/brand/${brand.id}`}
                className="card-premium flex flex-col items-center p-4 md:p-5 group h-full min-h-[140px] justify-center"
              >
                {brand.image && (
                  <div className="w-full h-24 flex items-center justify-center mb-3">
                    <img
                      src={brand.image}
                      alt={brand.name}
                      loading="lazy"
                      className="object-contain w-full h-full max-h-20 group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                )}
                <p className="font-semibold text-sm text-(--text-color) text-center group-hover:text-(--bg-color) transition-colors">
                  {brand.name}
                </p>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

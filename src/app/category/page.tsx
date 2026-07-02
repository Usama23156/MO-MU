'use client'

import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import type { RootState, AppDispatch } from '@/store/store'
import { fetchCategories } from '@/store/categorySlice'
import Link from 'next/link'
import Loading from "@/_component/loading/page"
import { motion } from 'framer-motion'
import EmptyState from '@/_component/ui/EmptyState'
import { IoGridOutline } from 'react-icons/io5'

export default function CategoriesPage() {
  const dispatch = useDispatch<AppDispatch>()
  const { data, loading } = useSelector(
    (state: RootState) => state.categories
  )

  useEffect(() => {
    dispatch(fetchCategories())
  }, [dispatch])

  if (loading) {
    return <Loading />
  }

  if (data.length === 0) {
    return (
      <div className="pt-28 pb-16">
        <div className="container-premium card-premium">
          <EmptyState
            icon={<IoGridOutline size={32} />}
            title="لا توجد أقسام"
            description="لم يتم إضافة أقسام بعد. تحقق لاحقاً."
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
          <h1 className="text-2xl md:text-3xl font-bold text-(--text-color)">جميع الأقسام</h1>
          <p className="text-sm text-(--text-muted) mt-1">{data.length} قسم متاح</p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-5">
          {data.map((category, i) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
            >
              <Link
                href={`/productDetails/category/${category.id}`}
                className="card-premium flex flex-col items-center p-4 md:p-5 group h-full"
              >
                {category.image && (
                  <div className="w-full aspect-square bg-(--surface) rounded-xl overflow-hidden flex items-center justify-center p-3 mb-3">
                    <img
                      src={category.image}
                      alt={category.name}
                      loading="lazy"
                      className="object-contain w-full h-full max-h-24 group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                )}
                <p className="font-semibold text-sm md:text-base text-(--text-color) text-center group-hover:text-(--bg-color) transition-colors">
                  {category.name}
                </p>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

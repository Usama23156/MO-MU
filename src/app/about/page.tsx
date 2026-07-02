import React from 'react'
import Link from 'next/link'
import { IoCarOutline, IoShieldCheckmarkOutline, IoHeartOutline } from 'react-icons/io5'

const page = () => {
  return (
    <div className="pt-20 md:pt-24">
      <div className="relative h-64 md:h-80 lg:h-96 overflow-hidden">
        <img
          loading="lazy"
          src="/about.jpeg"
          alt="عن M&M سوبر ماركت"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/30 to-transparent" />
        <div className="absolute inset-0 flex items-end">
          <div className="container-premium pb-8 md:pb-12">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white">
              من نحن
            </h1>
            <p className="text-white/80 mt-2 text-sm md:text-base max-w-lg">
              رحلتنا في تقديم أفضل تجربة تسوق أونلاين
            </p>
          </div>
        </div>
      </div>

      <div className="container-premium py-12 md:py-16">
        <div className="max-w-3xl mx-auto">
          <p className="text-(--text-muted) leading-relaxed text-sm md:text-base mb-8">
            في M&M سوبر ماركت، نؤمن بأن التسوق يجب أن يكون تجربة سهلة وممتعة. نقدم لكم تشكيلة واسعة من المنتجات الطازجة والجودة العالية بأسعار منافسة، مع خدمة توصيل سريعة لجميع المناطق.
          </p>

          <blockquote className="border-r-4 border-(--bg-color) pr-6 my-10">
            <p className="text-xl md:text-2xl font-bold text-(--text-color) leading-relaxed">
              نسعى دائماً لتوفير أفضل المنتجات بأعلى معايير الجودة لعملائنا الكرام.
            </p>
          </blockquote>

          <p className="text-(--text-muted) leading-relaxed text-sm md:text-base mb-12">
            منذ تأسيسنا، كان هدفنا الأساسي هو رضا العملاء. نعمل مع أفضل الموردين لضمان وصول منتجات طازجة إلى منزلكم، مع فريق دعم متاح على مدار الساعة لخدمتكم.
          </p>
        </div>

        <div className="grid sm:grid-cols-3 gap-6 md:gap-8 mb-16">
          {[
            { icon: IoCarOutline, title: "توصيل سريع", desc: "خلال 24 ساعة لجميع المناطق" },
            { icon: IoShieldCheckmarkOutline, title: "جودة مضمونة", desc: "منتجات طازجة بأعلى المعايير" },
            { icon: IoHeartOutline, title: "رضا العملاء", desc: "أولويتنا دائماً سعادتكم" },
          ].map((item) => (
            <div key={item.title} className="card-premium p-6 text-center">
              <div className="w-12 h-12 rounded-xl bg-orange-50 flex items-center justify-center text-(--bg-color) mx-auto mb-4">
                <item.icon size={24} />
              </div>
              <h3 className="font-bold text-(--text-color) mb-2">{item.title}</h3>
              <p className="text-sm text-(--text-muted)">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="relative rounded-2xl overflow-hidden h-48 md:h-64">
          <img
            loading="lazy"
            src="/about.jpeg"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>

        <div className="text-center mt-12">
          <Link href="/productDetails/all/all" className="btn-primary">
            ابدأ التسوق الآن
          </Link>
        </div>
      </div>
    </div>
  )
}

export default page

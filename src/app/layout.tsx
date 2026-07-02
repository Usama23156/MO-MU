import { Cairo } from "next/font/google"
import "./globals.css"
import Providers from "./providers"
import Navbar from "@/_component/navbar/page"
import Footer from "@/_component/footer/page"
import { Suspense } from "react"

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700", "800"],
})

export const metadata = {
  title: "M&M - سوبر ماركت أونلاين",
  description: "تسوق منتجات طازجة بأفضل الأسعار مع توصيل سريع",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`${cairo.variable} min-h-screen flex flex-col antialiased`}>
        <Providers>
          <Suspense fallback={null}>
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </Suspense>
        </Providers>
      </body>
    </html>
  )
}

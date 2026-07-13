import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { Toaster } from "@/components/ui/toaster"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "SahabatPetani - Sahabat Cerdas untuk Pertanian yang Lebih Produktif",
  description: "Platform pertanian berbasis AI yang membantu petani dalam prediksi panen, rekomendasi tanaman, analisis penyakit, dan manajemen usaha tani.",
  keywords: "pertanian, AI, prediksi panen, rekomendasi tanaman, analisis penyakit, manajemen usaha tani, cuaca, harga pasar",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body className={inter.className}>
        {children}
        <Toaster />
      </body>
    </html>
  )
}

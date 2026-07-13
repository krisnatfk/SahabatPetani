import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import {
  Leaf,
  CloudRain,
  TrendingUp,
  Calculator,
  Brain,
  BarChart3,
  Calendar,
  GraduationCap,
  ArrowRight,
  CheckCircle2
} from "lucide-react"

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-green-50 to-white py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-8 items-center">
            <div className="flex flex-col justify-center space-y-8">
              <div className="space-y-4">
                <h1 className="text-4xl font-bold tracking-tight text-green-900 sm:text-5xl md:text-6xl">
                  SahabatPetani
                </h1>
                <p className="text-xl text-green-700 font-medium">
                  Sahabat Cerdas untuk Pertanian yang Lebih Produktif
                </p>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Platform pertanian berbasis AI yang membantu Anda menentukan tanaman yang tepat,
                  mendeteksi penyakit, memprediksi hasil panen, dan mengelola usaha pertanian berdasarkan data.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="text-lg">
                  <Link href="/dashboard">
                    Mulai Sekarang
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="text-lg">
                  <Link href="#features">
                    Pelajari Fitur
                  </Link>
                </Button>
              </div>
              <div className="flex items-center gap-8 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-green-600" />
                  <span>Gratis untuk petani</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-green-600" />
                  <span>Berbasis AI</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-green-600" />
                  <span>Mudah digunakan</span>
                </div>
              </div>
            </div>
            <div className="relative lg:block">
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-green-400 to-green-600 p-8 shadow-2xl">
                <div className="flex h-full items-center justify-center">
                  <Leaf className="h-48 w-48 text-white opacity-90" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-7xl">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Fitur Unggulan
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              SahabatPetani menyediakan berbagai fitur untuk membantu Anda mengambil keputusan
              yang lebih baik dalam mengelola pertanian.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            <Card className="border-2 hover:border-green-500 transition-colors">
              <CardHeader>
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-green-100">
                  <Brain className="h-6 w-6 text-green-600" />
                </div>
                <CardTitle>Analisis Pertanian Berbasis AI</CardTitle>
                <CardDescription>
                  Prediksi hasil panen, rekomendasi tanaman berdasarkan wilayah, dan deteksi penyakit
                  tanaman menggunakan kecerdasan buatan.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2 hover:border-green-500 transition-colors">
              <CardHeader>
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100">
                  <BarChart3 className="h-6 w-6 text-blue-600" />
                </div>
                <CardTitle>Informasi Harga Pasar</CardTitle>
                <CardDescription>
                  Pantau harga komoditas pertanian secara real-time dari berbagai pasar di Indonesia
                  untuk keputusan penjualan yang tepat.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2 hover:border-green-500 transition-colors">
              <CardHeader>
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-yellow-100">
                  <Calculator className="h-6 w-6 text-yellow-600" />
                </div>
                <CardTitle>Manajemen Usaha Tani</CardTitle>
                <CardDescription>
                  Hitung modal, pendapatan, dan keuntungan dengan mudah. Kelola kalender tanam
                  dan atur jadwal kegiatan pertanian.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2 hover:border-green-500 transition-colors">
              <CardHeader>
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-purple-100">
                  <GraduationCap className="h-6 w-6 text-purple-600" />
                </div>
                <CardTitle>Edukasi Pertanian</CardTitle>
                <CardDescription>
                  Akses video edukasi tentang budidaya, pemupukan, pengendalian hama, dan
                  teknologi pertanian terkini.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Cara Kerja Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-green-50">
        <div className="mx-auto max-w-7xl">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Cara Kerja
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Mulai menggunakan SahabatPetani dalam tiga langkah mudah
            </p>
          </div>

          <div className="grid gap-12 md:grid-cols-3">
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-600 text-white text-2xl font-bold">
                1
              </div>
              <h3 className="text-xl font-semibold text-gray-900">
                Masukkan Data Lahan
              </h3>
              <p className="text-gray-600">
                Daftarkan lokasi dan data lahan Anda. Sistem akan mengambil data cuaca
                dan kondisi wilayah secara otomatis.
              </p>
            </div>

            <div className="flex flex-col items-center text-center space-y-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-600 text-white text-2xl font-bold">
                2
              </div>
              <h3 className="text-xl font-semibold text-gray-900">
                Dapatkan Analisis AI
              </h3>
              <p className="text-gray-600">
                Kecerdasan buatan kami akan menganalisis data cuaca, kondisi lahan,
                dan memberikan rekomendasi yang tepat.
              </p>
            </div>

            <div className="flex flex-col items-center text-center space-y-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-600 text-white text-2xl font-bold">
                3
              </div>
              <h3 className="text-xl font-semibold text-gray-900">
                Ambil Keputusan Cerdas
              </h3>
              <p className="text-gray-600">
                Gunakan rekomendasi kami untuk menentukan tanaman, waktu tanam,
                dan strategi pengelolaan usaha tani Anda.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Manfaat Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl mb-8">
                Manfaat SahabatPetani
              </h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <CheckCircle2 className="h-6 w-6 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">
                      Mengurangi Risiko Gagal Tanam
                    </h3>
                    <p className="text-gray-600">
                      Rekomendasi tanaman berdasarkan data cuaca dan kondisi wilayah membantu
                      Anda memilih tanaman yang paling cocok.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <CheckCircle2 className="h-6 w-6 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">
                      Deteksi Penyakit Lebih Awal
                    </h3>
                    <p className="text-gray-600">
                      Upload foto tanaman yang sakit dan dapatkan identifikasi penyakit
                      beserta cara penanganannya.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <CheckCircle2 className="h-6 w-6 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">
                      Kelola Biaya dan Keuntungan
                    </h3>
                    <p className="text-gray-600">
                      Kalkulator keuntungan membantu Anda menghitung modal, pendapatan,
                      dan profit secara akurat.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <CheckCircle2 className="h-6 w-6 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">
                      Pantau Harga Pasar
                    </h3>
                    <p className="text-gray-600">
                      Informasi harga komoditas real-time membantu Anda menentukan
                      waktu jual yang tepat.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <CheckCircle2 className="h-6 w-6 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">
                      Atur Aktivitas Pertanian
                    </h3>
                    <p className="text-gray-600">
                      Kalender tanam dengan pengingat otomatis memastikan Anda tidak
                      melewatkan kegiatan penting.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-yellow-400 to-green-600 p-8 shadow-2xl">
                <div className="flex h-full items-center justify-center">
                  <TrendingUp className="h-48 w-48 text-white opacity-90" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            <div>
              <h3 className="text-white font-semibold text-lg mb-4">Tentang SahabatPetani</h3>
              <p className="text-sm text-gray-400">
                Platform pertanian berbasis AI yang membantu petani Indonesia meningkatkan
                produktivitas dan keuntungan melalui teknologi modern.
              </p>
            </div>

            <div>
              <h3 className="text-white font-semibold text-lg mb-4">Fitur</h3>
              <ul className="space-y-2 text-sm">
                <li><Link href="/ai" className="hover:text-white transition-colors">Analisis AI</Link></li>
                <li><Link href="/market" className="hover:text-white transition-colors">Harga Pasar</Link></li>
                <li><Link href="/business" className="hover:text-white transition-colors">Manajemen Usaha</Link></li>
                <li><Link href="/education" className="hover:text-white transition-colors">Edukasi</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-white font-semibold text-lg mb-4">Bantuan</h3>
              <ul className="space-y-2 text-sm">
                <li><Link href="/docs" className="hover:text-white transition-colors">Dokumentasi</Link></li>
                <li><Link href="/faq" className="hover:text-white transition-colors">FAQ</Link></li>
                <li><Link href="/contact" className="hover:text-white transition-colors">Kontak</Link></li>
                <li><Link href="/privacy" className="hover:text-white transition-colors">Kebijakan Privasi</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-white font-semibold text-lg mb-4">Ikuti Kami</h3>
              <p className="text-sm text-gray-400 mb-4">
                Dapatkan update terbaru tentang fitur dan tips pertanian
              </p>
              <div className="flex gap-4">
                <a href="#" className="hover:text-white transition-colors">Facebook</a>
                <a href="#" className="hover:text-white transition-colors">Twitter</a>
                <a href="#" className="hover:text-white transition-colors">Instagram</a>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-gray-800 text-center text-sm text-gray-400">
            <p>&copy; 2026 SahabatPetani. Semua hak dilindungi undang-undang.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

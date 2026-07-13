"use client"

import Link from "next/link"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Brain,
  Camera,
  Leaf,
  MapPin,
  History,
  ArrowRight,
  Sparkles,
} from "lucide-react"

export default function AIPage() {
  const aiFeatures = [
    {
      title: "Analisis Penyakit Tanaman",
      description: "Upload foto tanaman yang sakit untuk mendapatkan identifikasi penyakit dan rekomendasi penanganan menggunakan AI Vision.",
      icon: <Camera className="h-8 w-8" />,
      href: "/ai/disease-analysis",
      color: "text-purple-600",
      bgColor: "bg-purple-50",
      borderColor: "border-purple-200",
      features: [
        "Deteksi penyakit otomatis",
        "Rekomendasi penanganan organik",
        "Jadwal pemantauan",
        "Tingkat keparahan penyakit",
      ],
      badge: "AI Vision",
    },
    {
      title: "Prediksi Hasil Panen",
      description: "Dapatkan prediksi hasil panen berdasarkan data tanaman, cuaca, dan kondisi lahan menggunakan analisis AI.",
      icon: <Leaf className="h-8 w-8" />,
      href: "/ai/harvest-prediction",
      color: "text-green-600",
      bgColor: "bg-green-50",
      borderColor: "border-green-200",
      features: [
        "Estimasi tanggal panen",
        "Prediksi jumlah hasil",
        "Faktor risiko",
        "Rekomendasi optimalisasi",
      ],
      badge: "AI Analysis",
    },
    {
      title: "Rekomendasi Tanaman",
      description: "Temukan tanaman yang paling cocok untuk lokasi dan kondisi lahan Anda berdasarkan data cuaca dan AI.",
      icon: <MapPin className="h-8 w-8" />,
      href: "/ai/crop-recommendation",
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200",
      features: [
        "Analisis kesesuaian tanaman",
        "Potensi keuntungan",
        "Tingkat kesulitan",
        "Waktu tanam optimal",
      ],
      badge: "AI Analysis",
    },
    {
      title: "Riwayat Analisis",
      description: "Lihat kembali semua hasil analisis AI yang pernah Anda lakukan untuk referensi dan perbandingan.",
      icon: <History className="h-8 w-8" />,
      href: "/ai/history",
      color: "text-gray-600",
      bgColor: "bg-gray-50",
      borderColor: "border-gray-200",
      features: [
        "Riwayat lengkap",
        "Filter berdasarkan jenis",
        "Export laporan",
        "Statistik analisis",
      ],
      badge: "History",
    },
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="h-6 w-6 text-purple-600" />
          <span className="text-sm font-medium text-purple-600">AI-Powered</span>
        </div>
        <h1 className="text-3xl font-bold text-gray-900">Analisis Pertanian Berbasis AI</h1>
        <p className="mt-2 text-gray-600">
          Gunakan kecerdasan buatan untuk menganalisis tanaman, memprediksi hasil panen,
          dan mendapatkan rekomendasi yang tepat untuk pertanian Anda.
        </p>
      </div>

      {/* Info Card */}
      <Card className="bg-gradient-to-br from-purple-50 to-blue-50 border-purple-200">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <div className="rounded-lg bg-white p-3">
              <Brain className="h-6 w-6 text-purple-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-1">
                Teknologi AI Terkini
              </h3>
              <p className="text-sm text-gray-700">
                SahabatPetani menggunakan teknologi AI terbaru dari OpenAI untuk menganalisis
                gambar tanaman, memprediksi hasil panen, dan memberikan rekomendasi yang akurat
                berdasarkan data cuaca dan kondisi lahan Anda.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* AI Features Grid */}
      <div className="grid gap-6 md:grid-cols-2">
        {aiFeatures.map((feature) => (
          <Card
            key={feature.href}
            className={`hover:shadow-lg transition-shadow ${feature.borderColor}`}
          >
            <CardHeader>
              <div className="flex items-start justify-between mb-2">
                <div className={`rounded-lg p-3 ${feature.bgColor}`}>
                  <div className={feature.color}>{feature.icon}</div>
                </div>
                <span className="text-xs font-medium px-2 py-1 rounded-full bg-purple-100 text-purple-600">
                  {feature.badge}
                </span>
              </div>
              <CardTitle className="text-xl">{feature.title}</CardTitle>
              <CardDescription className="text-sm mt-2">
                {feature.description}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 mb-6">
                {feature.features.map((item, index) => (
                  <li key={index} className="flex items-center gap-2 text-sm text-gray-600">
                    <div className="h-1.5 w-1.5 rounded-full bg-gray-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <Link href={feature.href}>
                <Button className="w-full group">
                  <span>Gunakan Sekarang</span>
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* How It Works */}
      <Card>
        <CardHeader>
          <CardTitle>Cara Kerja AI</CardTitle>
          <CardDescription>
            Proses analisis menggunakan teknologi kecerdasan buatan yang canggih
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="flex flex-col items-center text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-purple-100 text-purple-600 font-bold mb-3">
                1
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Input Data</h4>
              <p className="text-sm text-gray-600">
                Upload foto atau masukkan data tanaman, lahan, dan kondisi pertanian Anda
              </p>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-purple-100 text-purple-600 font-bold mb-3">
                2
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Analisis AI</h4>
              <p className="text-sm text-gray-600">
                AI menganalisis data dengan model machine learning dan data cuaca real-time
              </p>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-purple-100 text-purple-600 font-bold mb-3">
                3
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Hasil & Rekomendasi</h4>
              <p className="text-sm text-gray-600">
                Dapatkan hasil analisis lengkap dengan rekomendasi tindakan yang dapat diambil
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tips */}
      <Card className="border-blue-200 bg-blue-50">
        <CardContent className="p-6">
          <h3 className="font-semibold text-gray-900 mb-3">💡 Tips Menggunakan AI</h3>
          <ul className="space-y-2">
            <li className="flex items-start gap-2 text-sm text-gray-700">
              <span className="text-blue-600 font-bold">•</span>
              <span>
                Gunakan foto yang jelas dan fokus untuk analisis penyakit yang lebih akurat
              </span>
            </li>
            <li className="flex items-start gap-2 text-sm text-gray-700">
              <span className="text-blue-600 font-bold">•</span>
              <span>
                Lengkapi data tanaman dan lahan untuk prediksi yang lebih presisi
              </span>
            </li>
            <li className="flex items-start gap-2 text-sm text-gray-700">
              <span className="text-blue-600 font-bold">•</span>
              <span>
                Simpan hasil analisis untuk referensi dan perbandingan di masa depan
              </span>
            </li>
            <li className="flex items-start gap-2 text-sm text-gray-700">
              <span className="text-blue-600 font-bold">•</span>
              <span>
                Hasil AI adalah rekomendasi - konsultasi dengan ahli untuk keputusan penting
              </span>
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  )
}

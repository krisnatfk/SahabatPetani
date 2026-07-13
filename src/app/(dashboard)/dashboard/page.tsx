"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { getWeatherByCity } from "@/lib/weather/client"
import { WeatherData } from "@/types"
import {
  Brain,
  TrendingUp,
  Calculator,
  Calendar,
  CloudRain,
  Thermometer,
  Droplets,
  Wind,
  ArrowRight,
  Leaf,
  AlertTriangle,
  CheckCircle2,
  Clock,
} from "lucide-react"

export default function DashboardPage() {
  const [userName, setUserName] = useState("Petani")
  const [userLocation, setUserLocation] = useState({ city: "", province: "" })
  const [weather, setWeather] = useState<WeatherData | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      const savedProfile = localStorage.getItem("userProfile")
      const profile = savedProfile ? JSON.parse(savedProfile) : null
      const name = profile?.name || "Petani"
      const city = profile?.city || "Bandung"
      const province = profile?.province || "Jawa Barat"

      setUserName(name)
      setUserLocation({ city, province })

      const weatherData = await getWeatherByCity(city, province)
      setWeather(weatherData)
    } catch (error) {
      console.error("Error loading dashboard data:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const quickActions = [
    {
      title: "Analisis Penyakit",
      description: "Upload foto tanaman untuk deteksi penyakit",
      href: "/ai/disease-analysis",
      icon: <Brain className="h-6 w-6" />,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
    },
    {
      title: "Prediksi Panen",
      description: "Prediksi hasil panen berdasarkan data Anda",
      href: "/ai/harvest-prediction",
      icon: <Leaf className="h-6 w-6" />,
      color: "text-green-600",
      bgColor: "bg-green-50",
    },
    {
      title: "Harga Pasar",
      description: "Pantau harga komoditas terkini",
      href: "/market",
      icon: <TrendingUp className="h-6 w-6" />,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      title: "Kalkulator Usaha",
      description: "Hitung keuntungan usaha tani Anda",
      href: "/business/calculator",
      icon: <Calculator className="h-6 w-6" />,
      color: "text-yellow-600",
      bgColor: "bg-yellow-50",
    },
  ]

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center space-y-4">
          <Leaf className="h-12 w-12 text-green-600 mx-auto animate-pulse" />
          <p className="text-gray-600">Memuat dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          Selamat datang, {userName}! 👋
        </h1>
        <p className="mt-2 text-gray-600">
          Berikut adalah ringkasan aktivitas pertanian Anda hari ini.
        </p>
      </div>

      {/* Weather Card */}
      {weather && userLocation.city && (
        <Card className="bg-gradient-to-br from-blue-50 to-green-50 border-none">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CloudRain className="h-5 w-5 text-blue-600" />
              Cuaca Hari Ini
            </CardTitle>
            <CardDescription>{userLocation.city}, {userLocation.province}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white rounded-lg">
                  <Thermometer className="h-6 w-6 text-orange-500" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">{weather.temperature}°C</p>
                  <p className="text-sm text-gray-600">Suhu</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2 bg-white rounded-lg">
                  <Droplets className="h-6 w-6 text-blue-500" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">{weather.humidity}%</p>
                  <p className="text-sm text-gray-600">Kelembapan</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2 bg-white rounded-lg">
                  <Wind className="h-6 w-6 text-gray-500" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">{weather.wind_speed} m/s</p>
                  <p className="text-sm text-gray-600">Angin</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2 bg-white rounded-lg">
                  <CloudRain className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">{weather.rainfall} mm</p>
                  <p className="text-sm text-gray-600">Curah Hujan</p>
                </div>
              </div>
            </div>

            <div className="mt-4 p-3 bg-white rounded-lg">
              <p className="text-sm text-gray-700 capitalize">
                <span className="font-medium">Kondisi:</span> {weather.weather_condition}
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Quick Actions */}
      <div>
        <h2 className="text-xl font-bold text-gray-900 mb-4">Aksi Cepat</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {quickActions.map((action) => (
            <Link key={action.href} href={action.href}>
              <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
                <CardContent className="p-6">
                  <div className={`inline-flex p-3 rounded-lg ${action.bgColor} mb-4`}>
                    <div className={action.color}>{action.icon}</div>
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">{action.title}</h3>
                  <p className="text-sm text-gray-600 mb-4">{action.description}</p>
                  <div className="flex items-center text-sm font-medium text-green-600">
                    Mulai
                    <ArrowRight className="ml-1 h-4 w-4" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>

      {/* Recommendations & Reminders */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Recommendations */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-green-600" />
              Rekomendasi Hari Ini
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex gap-3 p-3 bg-green-50 rounded-lg">
              <CheckCircle2 className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-gray-900">
                  Cuaca cerah, cocok untuk penyemprotan
                </p>
                <p className="text-xs text-gray-600 mt-1">
                  Kelembapan rendah, angin tenang - kondisi ideal
                </p>
              </div>
            </div>

            <div className="flex gap-3 p-3 bg-blue-50 rounded-lg">
              <CheckCircle2 className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-gray-900">
                  Periksa sistem irigasi Anda
                </p>
                <p className="text-xs text-gray-600 mt-1">
                  Tidak ada hujan diprediksi 3 hari ke depan
                </p>
              </div>
            </div>

            <div className="flex gap-3 p-3 bg-yellow-50 rounded-lg">
              <AlertTriangle className="h-5 w-5 text-yellow-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-gray-900">
                  Pantau harga cabai merah
                </p>
                <p className="text-xs text-gray-600 mt-1">
                  Harga naik 15% minggu ini - waktu jual yang baik
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Reminders */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-blue-600" />
              Pengingat Mendatang
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-start gap-3 p-3 border rounded-lg">
              <Calendar className="h-5 w-5 text-gray-600 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">Pemupukan Lahan A</p>
                <p className="text-xs text-gray-600 mt-1">Besok, 07:00</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 border rounded-lg">
              <Calendar className="h-5 w-5 text-gray-600 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">Penyemprotan Hama</p>
                <p className="text-xs text-gray-600 mt-1">2 hari lagi, 06:00</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 border rounded-lg">
              <Calendar className="h-5 w-5 text-gray-600 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">Perkiraan Panen Padi</p>
                <p className="text-xs text-gray-600 mt-1">2 minggu lagi</p>
              </div>
            </div>

            <Link href="/business/calendar">
              <Button variant="outline" className="w-full mt-2">
                Lihat Semua Jadwal
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>

      {/* Getting Started Guide (for new users) */}
      <Card className="bg-gradient-to-br from-green-50 to-blue-50 border-green-200">
        <CardHeader>
          <CardTitle>Mulai Menggunakan SahabatPetani</CardTitle>
          <CardDescription>
            Maksimalkan hasil panen Anda dengan fitur-fitur kami
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="flex gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-600 text-white text-sm font-bold flex-shrink-0">
                1
              </div>
              <div>
                <p className="font-medium text-gray-900">Lengkapi Profil</p>
                <p className="text-sm text-gray-600 mt-1">
                  Tambahkan lokasi dan data lahan Anda
                </p>
                <Link href="/profile" className="text-sm text-green-600 hover:underline mt-1 inline-block">
                  Lengkapi sekarang →
                </Link>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-600 text-white text-sm font-bold flex-shrink-0">
                2
              </div>
              <div>
                <p className="font-medium text-gray-900">Coba Analisis AI</p>
                <p className="text-sm text-gray-600 mt-1">
                  Deteksi penyakit atau prediksi panen
                </p>
                <Link href="/ai" className="text-sm text-green-600 hover:underline mt-1 inline-block">
                  Mulai analisis →
                </Link>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-600 text-white text-sm font-bold flex-shrink-0">
                3
              </div>
              <div>
                <p className="font-medium text-gray-900">Pantau Harga</p>
                <p className="text-sm text-gray-600 mt-1">
                  Lihat harga komoditas terkini
                </p>
                <Link href="/market" className="text-sm text-green-600 hover:underline mt-1 inline-block">
                  Lihat harga →
                </Link>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

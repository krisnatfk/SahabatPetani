"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  UserCog,
  Brain,
  MapPin,
  Calculator,
  TrendingUp,
  GraduationCap,
  Bell,
  Settings,
  Activity,
  BarChart3,
} from "lucide-react"

type Stats = {
  totalAnalyses: number
  diseaseAnalyses: number
  harvestPredictions: number
  cropRecommendations: number
  totalFarms: number
  totalCalculations: number
  totalNotifications: number
  recentActivity: Array<{
    type: string
    title: string
    date: string
  }>
}

export default function AdminPage() {
  const [stats, setStats] = useState<Stats>({
    totalAnalyses: 0,
    diseaseAnalyses: 0,
    harvestPredictions: 0,
    cropRecommendations: 0,
    totalFarms: 0,
    totalCalculations: 0,
    totalNotifications: 0,
    recentActivity: [],
  })

  useEffect(() => {
    loadStats()
  }, [])

  const loadStats = () => {
    const aiHistory = JSON.parse(localStorage.getItem("aiHistory") || "[]")
    const farms = JSON.parse(localStorage.getItem("farms") || "[]")
    const calculations = JSON.parse(localStorage.getItem("businessCalculations") || "[]")
    const notifications = JSON.parse(localStorage.getItem("notifications") || "[]")

    const diseaseCount = aiHistory.filter((h: any) => h.type === "disease-analysis").length
    const harvestCount = aiHistory.filter((h: any) => h.type === "harvest-prediction").length
    const cropRecCount = aiHistory.filter((h: any) => h.type === "crop-recommendation").length

    const recentActivity = [
      ...aiHistory.slice(0, 5).map((h: any) => ({
        type: h.type,
        title: h.title,
        date: h.createdAt,
      })),
      ...calculations.slice(0, 3).map((c: any) => ({
        type: "calculation",
        title: `Perhitungan ${c.cropName}`,
        date: c.createdAt,
      })),
    ]
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, 10)

    setStats({
      totalAnalyses: aiHistory.length,
      diseaseAnalyses: diseaseCount,
      harvestPredictions: harvestCount,
      cropRecommendations: cropRecCount,
      totalFarms: farms.length,
      totalCalculations: calculations.length,
      totalNotifications: notifications.length,
      recentActivity,
    })
  }

  const getActivityIcon = (type: string) => {
    switch (type) {
      case "disease-analysis":
        return <Brain className="h-4 w-4 text-purple-600" />
      case "harvest-prediction":
        return <TrendingUp className="h-4 w-4 text-green-600" />
      case "crop-recommendation":
        return <MapPin className="h-4 w-4 text-blue-600" />
      case "calculation":
        return <Calculator className="h-4 w-4 text-yellow-600" />
      default:
        return <Activity className="h-4 w-4 text-gray-600" />
    }
  }

  const getActivityLabel = (type: string) => {
    switch (type) {
      case "disease-analysis":
        return "Analisis Penyakit"
      case "harvest-prediction":
        return "Prediksi Panen"
      case "crop-recommendation":
        return "Rekomendasi Tanaman"
      case "calculation":
        return "Kalkulator"
      default:
        return type
    }
  }

  const statCards = [
    {
      title: "Total Analisis AI",
      value: stats.totalAnalyses,
      icon: <Brain className="h-8 w-8" />,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
      description: "Semua jenis analisis AI",
    },
    {
      title: "Analisis Penyakit",
      value: stats.diseaseAnalyses,
      icon: <Brain className="h-8 w-8" />,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
      description: "Upload foto tanaman",
    },
    {
      title: "Prediksi Panen",
      value: stats.harvestPredictions,
      icon: <TrendingUp className="h-8 w-8" />,
      color: "text-green-600",
      bgColor: "bg-green-50",
      description: "Estimasi hasil panen",
    },
    {
      title: "Rekomendasi Tanaman",
      value: stats.cropRecommendations,
      icon: <MapPin className="h-8 w-8" />,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      description: "Saran tanaman per lokasi",
    },
    {
      title: "Data Lahan",
      value: stats.totalFarms,
      icon: <MapPin className="h-8 w-8" />,
      color: "text-green-600",
      bgColor: "bg-green-50",
      description: "Lahan terdaftar",
    },
    {
      title: "Perhitungan Usaha",
      value: stats.totalCalculations,
      icon: <Calculator className="h-8 w-8" />,
      color: "text-yellow-600",
      bgColor: "bg-yellow-50",
      description: "Kalkulasi profit/loss",
    },
    {
      title: "Notifikasi",
      value: stats.totalNotifications,
      icon: <Bell className="h-8 w-8" />,
      color: "text-red-600",
      bgColor: "bg-red-50",
      description: "Notifikasi aktif",
    },
    {
      title: "Video Edukasi",
      value: 10,
      icon: <GraduationCap className="h-8 w-8" />,
      color: "text-indigo-600",
      bgColor: "bg-indigo-50",
      description: "Video tersedia",
    },
  ]

  return (
    <div className="space-y-8">
      <div>
        <div className="flex items-center gap-2 mb-2">
          <UserCog className="h-6 w-6 text-gray-600" />
          <span className="text-sm font-medium text-gray-600">Administrator</span>
        </div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard Admin</h1>
        <p className="mt-2 text-gray-600">
          Statistik penggunaan aplikasi SahabatPetani (data tersimpan di browser).
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {statCards.map((card, index) => (
          <Card key={index} className="hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                {card.title}
              </CardTitle>
              <div className={`rounded-lg p-2 ${card.bgColor}`}>
                <div className={card.color}>{card.icon}</div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900">{card.value}</div>
              <p className="text-xs text-gray-500 mt-1">{card.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              Distribusi Fitur AI
            </CardTitle>
            <CardDescription>Penggunaan per jenis analisis</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              { label: "Analisis Penyakit", value: stats.diseaseAnalyses, color: "bg-purple-600" },
              { label: "Prediksi Panen", value: stats.harvestPredictions, color: "bg-green-600" },
              { label: "Rekomendasi Tanaman", value: stats.cropRecommendations, color: "bg-blue-600" },
            ].map((item, index) => {
              const percentage = stats.totalAnalyses > 0 ? (item.value / stats.totalAnalyses) * 100 : 0
              return (
                <div key={index}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-700">{item.label}</span>
                    <span className="font-medium text-gray-900">{item.value} ({percentage.toFixed(0)}%)</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`${item.color} h-2 rounded-full transition-all`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              )
            })}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5" />
              Aktivitas Terbaru
            </CardTitle>
            <CardDescription>10 aktivitas terakhir pengguna</CardDescription>
          </CardHeader>
          <CardContent>
            {stats.recentActivity.length === 0 ? (
              <p className="text-sm text-gray-500 text-center py-8">
                Belum ada aktivitas tercatat
              </p>
            ) : (
              <div className="space-y-3">
                {stats.recentActivity.map((activity, index) => (
                  <div key={index} className="flex items-start gap-3 p-2 rounded-lg hover:bg-gray-50">
                    <div className="mt-0.5">{getActivityIcon(activity.type)}</div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">
                        {activity.title}
                      </p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs text-gray-500">
                          {getActivityLabel(activity.type)}
                        </span>
                        <span className="text-xs text-gray-400">•</span>
                        <span className="text-xs text-gray-500">
                          {new Date(activity.date).toLocaleDateString("id-ID")}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <Card className="bg-gradient-to-br from-green-50 to-blue-50 border-green-200">
        <CardHeader>
          <CardTitle>Informasi Sistem</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-2">
          <div className="flex items-center gap-3">
            <Settings className="h-5 w-5 text-gray-600" />
            <div>
              <p className="text-sm font-medium text-gray-900">Mode Aplikasi</p>
              <p className="text-xs text-gray-600">Tanpa login, data lokal (localStorage)</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Activity className="h-5 w-5 text-gray-600" />
            <div>
              <p className="text-sm font-medium text-gray-900">Status</p>
              <p className="text-xs text-gray-600">Aplikasi berjalan normal</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

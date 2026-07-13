"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { toast } from "@/hooks/use-toast"
import { AlertTriangle, Bell, Calendar, CheckCheck, CloudRain, Trash2, TrendingUp } from "lucide-react"

type AppNotification = {
  id: string
  title: string
  message: string
  type: "weather" | "price" | "calendar" | "analysis" | "system"
  read: boolean
  createdAt: string
}

const sampleNotifications: AppNotification[] = [
  {
    id: "1",
    title: "Potensi Hujan Sore Ini",
    message: "Disarankan menunda penyemprotan hingga cuaca membaik.",
    type: "weather",
    read: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: "2",
    title: "Harga Cabai Naik",
    message: "Cabai merah naik 12% dibanding minggu lalu di data simulasi.",
    type: "price",
    read: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: "3",
    title: "Jadwal Pemupukan",
    message: "Pemupukan lahan utama dijadwalkan besok pagi.",
    type: "calendar",
    read: true,
    createdAt: new Date().toISOString(),
  },
]

const iconMap = {
  weather: <CloudRain className="h-5 w-5 text-blue-600" />,
  price: <TrendingUp className="h-5 w-5 text-green-600" />,
  calendar: <Calendar className="h-5 w-5 text-purple-600" />,
  analysis: <AlertTriangle className="h-5 w-5 text-yellow-600" />,
  system: <Bell className="h-5 w-5 text-gray-600" />,
}

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<AppNotification[]>([])
  const [filter, setFilter] = useState("all")

  useEffect(() => {
    const saved = localStorage.getItem("notifications")
    if (saved) {
      setNotifications(JSON.parse(saved))
      return
    }
    setNotifications(sampleNotifications)
    localStorage.setItem("notifications", JSON.stringify(sampleNotifications))
  }, [])

  const saveNotifications = (items: AppNotification[]) => {
    setNotifications(items)
    localStorage.setItem("notifications", JSON.stringify(items))
  }

  const markAllRead = () => {
    saveNotifications(notifications.map((item) => ({ ...item, read: true })))
    toast({ title: "Semua notifikasi dibaca" })
  }

  const deleteNotification = (id: string) => {
    saveNotifications(notifications.filter((item) => item.id !== id))
    toast({ title: "Notifikasi dihapus" })
  }

  const clearAll = () => {
    saveNotifications([])
    toast({ title: "Semua notifikasi dihapus" })
  }

  const filtered = filter === "all" ? notifications : notifications.filter((item) => item.type === filter)

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Notifikasi</h1>
          <p className="mt-2 text-gray-600">Pantau peringatan cuaca, harga, kalender, dan hasil analisis.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={markAllRead}>
            <CheckCheck className="mr-2 h-4 w-4" />
            Tandai Dibaca
          </Button>
          <Button variant="outline" onClick={clearAll}>
            <Trash2 className="mr-2 h-4 w-4" />
            Hapus Semua
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Pusat Notifikasi</CardTitle>
          <CardDescription>Data disimpan lokal di browser.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Select value={filter} onValueChange={setFilter}>
            <SelectTrigger className="w-full md:w-64"><SelectValue placeholder="Filter" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Semua</SelectItem>
              <SelectItem value="weather">Cuaca</SelectItem>
              <SelectItem value="price">Harga</SelectItem>
              <SelectItem value="calendar">Kalender</SelectItem>
              <SelectItem value="analysis">Analisis</SelectItem>
              <SelectItem value="system">Sistem</SelectItem>
            </SelectContent>
          </Select>

          {filtered.length === 0 ? (
            <div className="rounded-lg border border-dashed p-12 text-center">
              <Bell className="mx-auto h-12 w-12 text-gray-300" />
              <p className="mt-3 text-gray-600">Belum ada notifikasi.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {filtered.map((item) => (
                <div key={item.id} className={`flex gap-4 rounded-lg border p-4 ${item.read ? "bg-white" : "bg-green-50"}`}>
                  <div className="mt-1">{iconMap[item.type]}</div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="font-semibold text-gray-900">{item.title}</p>
                        <p className="mt-1 text-sm text-gray-600">{item.message}</p>
                        <p className="mt-2 text-xs text-gray-400">{new Date(item.createdAt).toLocaleString("id-ID")}</p>
                      </div>
                      <Button variant="ghost" size="icon" onClick={() => deleteNotification(item.id)}>
                        <Trash2 className="h-4 w-4 text-red-600" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

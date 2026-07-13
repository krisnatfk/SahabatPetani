"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { toast } from "@/hooks/use-toast"
import { Bell, Save, Settings } from "lucide-react"

const defaultSettings = {
  language: "id",
  theme: "light",
  defaultCity: "Bandung",
  defaultProvince: "Jawa Barat",
  aiDailyLimit: "20",
  enableWeatherAlerts: "true",
  enablePriceAlerts: "true",
  enableCalendarReminders: "true",
}

export default function SettingsPage() {
  const [settings, setSettings] = useState(defaultSettings)

  useEffect(() => {
    const saved = localStorage.getItem("appSettings")
    if (saved) setSettings({ ...defaultSettings, ...JSON.parse(saved) })
  }, [])

  const updateSetting = (field: string, value: string) => {
    setSettings((prev) => ({ ...prev, [field]: value }))
  }

  const saveSettings = () => {
    localStorage.setItem("appSettings", JSON.stringify(settings))
    toast({ title: "Pengaturan tersimpan", description: "Preferensi aplikasi berhasil diperbarui." })
  }

  return (
    <div className="max-w-4xl space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Pengaturan</h1>
        <p className="mt-2 text-gray-600">Atur preferensi aplikasi SahabatPetani.</p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <Settings className="h-6 w-6 text-green-600" />
            <div>
              <CardTitle>Preferensi Umum</CardTitle>
              <CardDescription>Bahasa, lokasi default, dan batas penggunaan AI.</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label>Bahasa</Label>
            <Select value={settings.language} onValueChange={(v) => updateSetting("language", v)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="id">Indonesia</SelectItem>
                <SelectItem value="en">English</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Tema</Label>
            <Select value={settings.theme} onValueChange={(v) => updateSetting("theme", v)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="light">Terang</SelectItem>
                <SelectItem value="dark">Gelap</SelectItem>
                <SelectItem value="system">Ikuti Sistem</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Kota Default</Label>
            <Input value={settings.defaultCity} onChange={(e) => updateSetting("defaultCity", e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label>Provinsi Default</Label>
            <Input value={settings.defaultProvince} onChange={(e) => updateSetting("defaultProvince", e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label>Batas Analisis AI Harian</Label>
            <Input type="number" value={settings.aiDailyLimit} onChange={(e) => updateSetting("aiDailyLimit", e.target.value)} />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <Bell className="h-6 w-6 text-blue-600" />
            <div>
              <CardTitle>Notifikasi</CardTitle>
              <CardDescription>Atur notifikasi cuaca, harga, dan kalender.</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {[
            ["enableWeatherAlerts", "Peringatan cuaca"],
            ["enablePriceAlerts", "Perubahan harga komoditas"],
            ["enableCalendarReminders", "Pengingat kalender tanam"],
          ].map(([key, label]) => (
            <div key={key} className="flex items-center justify-between rounded-lg border p-4">
              <div>
                <p className="font-medium text-gray-900">{label}</p>
                <p className="text-sm text-gray-600">Tampilkan notifikasi di pusat notifikasi aplikasi.</p>
              </div>
              <Select value={settings[key as keyof typeof settings]} onValueChange={(v) => updateSetting(key, v)}>
                <SelectTrigger className="w-32"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="true">Aktif</SelectItem>
                  <SelectItem value="false">Nonaktif</SelectItem>
                </SelectContent>
              </Select>
            </div>
          ))}
        </CardContent>
      </Card>

      <Button onClick={saveSettings} size="lg">
        <Save className="mr-2 h-5 w-5" />
        Simpan Pengaturan
      </Button>
    </div>
  )
}

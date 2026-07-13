"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { toast } from "@/hooks/use-toast"
import { Brain, Calendar, Download, Eye, History, Leaf, MapPin, Trash2 } from "lucide-react"

type HistoryItem = {
  id: string
  type: "disease-analysis" | "harvest-prediction" | "crop-recommendation"
  title: string
  cropName?: string
  confidence?: number
  createdAt: string
  data: any
}

export default function AIHistoryPage() {
  const [history, setHistory] = useState<HistoryItem[]>([])
  const [filter, setFilter] = useState("all")

  useEffect(() => {
    const saved = localStorage.getItem("aiHistory")
    if (saved) setHistory(JSON.parse(saved))
  }, [])

  const saveHistory = (items: HistoryItem[]) => {
    setHistory(items)
    localStorage.setItem("aiHistory", JSON.stringify(items))
  }

  const deleteItem = (id: string) => {
    saveHistory(history.filter((item) => item.id !== id))
    toast({ title: "Riwayat dihapus" })
  }

  const clearAll = () => {
    saveHistory([])
    toast({ title: "Semua riwayat dihapus" })
  }

  const exportData = () => {
    const dataStr = JSON.stringify(history, null, 2)
    const dataBlob = new Blob([dataStr], { type: "application/json" })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement("a")
    link.href = url
    link.download = `sahabatpetani-history-${new Date().toISOString().split("T")[0]}.json`
    link.click()
    URL.revokeObjectURL(url)
    toast({ title: "Data berhasil diexport" })
  }

  const filtered = filter === "all" ? history : history.filter((item) => item.type === filter)

  const getTypeLabel = (type: string) => {
    switch (type) {
      case "disease-analysis": return "Analisis Penyakit"
      case "harvest-prediction": return "Prediksi Panen"
      case "crop-recommendation": return "Rekomendasi Tanaman"
      default: return type
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "disease-analysis": return <Brain className="h-5 w-5 text-purple-600" />
      case "harvest-prediction": return <Leaf className="h-5 w-5 text-green-600" />
      case "crop-recommendation": return <MapPin className="h-5 w-5 text-blue-600" />
      default: return <History className="h-5 w-5 text-gray-600" />
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Riwayat Analisis AI</h1>
          <p className="mt-2 text-gray-600">
            Lihat kembali semua hasil analisis yang pernah dilakukan.
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={exportData} disabled={history.length === 0}>
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
          <Button variant="outline" onClick={clearAll} disabled={history.length === 0}>
            <Trash2 className="mr-2 h-4 w-4" />
            Hapus Semua
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Riwayat Lengkap</CardTitle>
          <CardDescription>
            Data tersimpan di browser Anda. Total: {history.length} analisis
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Select value={filter} onValueChange={setFilter}>
            <SelectTrigger className="w-full md:w-64">
              <SelectValue placeholder="Filter tipe analisis" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Semua Analisis</SelectItem>
              <SelectItem value="disease-analysis">Analisis Penyakit</SelectItem>
              <SelectItem value="harvest-prediction">Prediksi Panen</SelectItem>
              <SelectItem value="crop-recommendation">Rekomendasi Tanaman</SelectItem>
            </SelectContent>
          </Select>

          {filtered.length === 0 ? (
            <div className="rounded-lg border border-dashed p-12 text-center">
              <History className="mx-auto h-12 w-12 text-gray-300" />
              <p className="mt-3 text-gray-600">
                {filter === "all"
                  ? "Belum ada riwayat analisis. Mulai gunakan fitur AI untuk melihat riwayat di sini."
                  : "Tidak ada riwayat untuk tipe analisis ini."}
              </p>
              {filter === "all" && (
                <Link href="/ai">
                  <Button className="mt-4">
                    Mulai Analisis
                  </Button>
                </Link>
              )}
            </div>
          ) : (
            <div className="space-y-3">
              {filtered.map((item) => (
                <Card key={item.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-4">
                      <div className="mt-1">{getTypeIcon(item.type)}</div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-green-100 text-green-600">
                                {getTypeLabel(item.type)}
                              </span>
                              {item.confidence && (
                                <span className="text-xs text-gray-500">
                                  Keyakinan: {item.confidence}%
                                </span>
                              )}
                            </div>
                            <h3 className="font-semibold text-gray-900 truncate">{item.title}</h3>
                            {item.cropName && (
                              <p className="text-sm text-gray-600 mt-1">Tanaman: {item.cropName}</p>
                            )}
                            <div className="flex items-center gap-1 mt-2 text-xs text-gray-400">
                              <Calendar className="h-3 w-3" />
                              <span>{new Date(item.createdAt).toLocaleString("id-ID")}</span>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => {
                                const dataStr = JSON.stringify(item.data, null, 2)
                                const newWindow = window.open()
                                if (newWindow) {
                                  newWindow.document.write(`<pre>${dataStr}</pre>`)
                                }
                              }}
                            >
                              <Eye className="h-4 w-4 text-blue-600" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => deleteItem(item.id)}
                            >
                              <Trash2 className="h-4 w-4 text-red-600" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <Card className="bg-blue-50 border-blue-200">
        <CardContent className="p-6">
          <h3 className="font-semibold text-gray-900 mb-2">💡 Tips Menggunakan Riwayat</h3>
          <ul className="space-y-1 text-sm text-gray-700">
            <li>• Gunakan filter untuk mencari jenis analisis tertentu</li>
            <li>• Klik ikon mata untuk melihat detail lengkap hasil analisis</li>
            <li>• Export data untuk backup atau analisis lebih lanjut</li>
            <li>• Data tersimpan di browser - hapus cache browser akan menghapus riwayat</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  )
}

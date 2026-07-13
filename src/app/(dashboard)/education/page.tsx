"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { GraduationCap, Search, Play, Clock, ExternalLink } from "lucide-react"

type Video = {
  id: string
  title: string
  channel: string
  duration: string
  category: string
  difficulty: string
  thumbnail: string
  url: string
  description: string
}

const mockVideos: Video[] = [
  { id: "1", title: "Cara Menanam Padi Organik untuk Pemula", channel: "Petani Modern", duration: "15:30", category: "Budidaya Pangan", difficulty: "Pemula", thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/mqdefault.jpg", url: "https://youtube.com", description: "Tutorial lengkap menanam padi organik dari persiapan lahan hingga panen" },
  { id: "2", title: "Teknik Pemupukan yang Efektif dan Efisien", channel: "Tani Cerdas", duration: "12:45", category: "Pemupukan", difficulty: "Menengah", thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/mqdefault.jpg", url: "https://youtube.com", description: "Panduan pemupukan berimbang untuk hasil maksimal" },
  { id: "3", title: "Mengenal Hama Tanaman dan Cara Mengatasinya", channel: "Agro Indonesia", duration: "18:20", category: "Pengendalian Hama", difficulty: "Pemula", thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/mqdefault.jpg", url: "https://youtube.com", description: "Identifikasi hama umum dan metode pengendalian organik" },
  { id: "4", title: "Hidroponik NFT untuk Sayuran Dataran Rendah", channel: "Urban Farming ID", duration: "22:10", category: "Hidroponik", difficulty: "Lanjutan", thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/mqdefault.jpg", url: "https://youtube.com", description: "Sistem NFT lengkap untuk budidaya sayuran hidroponik" },
  { id: "5", title: "Budidaya Cabai Rawit di Polybag", channel: "Taman Sayur", duration: "14:55", category: "Budidaya Sayuran", difficulty: "Pemula", thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/mqdefault.jpg", url: "https://youtube.com", description: "Cara mudah menanam cabai rawit di lahan terbatas" },
  { id: "6", title: "Manajemen Air untuk Pertanian Berkelanjutan", channel: "Petani Modern", duration: "16:30", category: "Irigasi", difficulty: "Menengah", thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/mqdefault.jpg", url: "https://youtube.com", description: "Strategi pengelolaan air efisien di musim kemarau" },
  { id: "7", title: "Strategi Pemasaran Hasil Pertanian", channel: "Bisnis Tani", duration: "20:15", category: "Manajemen Usaha", difficulty: "Menengah", thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/mqdefault.jpg", url: "https://youtube.com", description: "Tips memasarkan produk pertanian ke pasar modern" },
  { id: "8", title: "Teknologi Drone untuk Monitoring Tanaman", channel: "AgriTech Indonesia", duration: "11:40", category: "Teknologi Pertanian", difficulty: "Lanjutan", thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/mqdefault.jpg", url: "https://youtube.com", description: "Aplikasi drone untuk pemantauan kesehatan tanaman" },
  { id: "9", title: "Budidaya Jamur Tiram di Rumah", channel: "Jamur Nusantara", duration: "13:25", category: "Budidaya Khusus", difficulty: "Pemula", thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/mqdefault.jpg", url: "https://youtube.com", description: "Panduan lengkap budidaya jamur tiram skala rumahan" },
  { id: "10", title: "Pertanian Organik: Dari Konsep hingga Praktik", channel: "Organic Farm", duration: "25:30", category: "Pertanian Organik", difficulty: "Menengah", thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/mqdefault.jpg", url: "https://youtube.com", description: "Prinsip dan implementasi pertanian organik bersertifikat" },
]

export default function EducationPage() {
  const [videos, setVideos] = useState<Video[]>(mockVideos)
  const [searchQuery, setSearchQuery] = useState("")
  const [categoryFilter, setCategoryFilter] = useState("all")
  const [difficultyFilter, setDifficultyFilter] = useState("all")

  const categories = ["all", ...Array.from(new Set(videos.map((v) => v.category)))]
  const difficulties = ["all", "Pemula", "Menengah", "Lanjutan"]

  const filteredVideos = videos.filter((video) => {
    const matchesSearch = video.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          video.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = categoryFilter === "all" || video.category === categoryFilter
    const matchesDifficulty = difficultyFilter === "all" || video.difficulty === difficultyFilter
    return matchesSearch && matchesCategory && matchesDifficulty
  })

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Pemula": return "bg-green-100 text-green-700"
      case "Menengah": return "bg-yellow-100 text-yellow-700"
      case "Lanjutan": return "bg-red-100 text-red-700"
      default: return "bg-gray-100 text-gray-700"
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <div className="flex items-center gap-2 mb-2">
          <GraduationCap className="h-6 w-6 text-purple-600" />
          <span className="text-sm font-medium text-purple-600">Belajar Pertanian</span>
        </div>
        <h1 className="text-3xl font-bold text-gray-900">Edukasi Pertanian</h1>
        <p className="mt-2 text-gray-600">
          Koleksi video tutorial dan panduan pertanian untuk meningkatkan pengetahuan Anda.
        </p>
      </div>

      <Card className="bg-blue-50 border-blue-200">
        <CardContent className="p-4">
          <p className="text-sm text-blue-900">
            <strong>📺 Konten Edukasi:</strong> Video ini adalah contoh untuk demo. Dalam aplikasi production, akan terhubung dengan YouTube Data API untuk konten aktual.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Cari & Filter Video</CardTitle>
          <CardDescription>Total: {filteredVideos.length} video</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-3">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Cari video..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>

            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Kategori" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Semua Kategori</SelectItem>
                {categories.slice(1).map((cat) => (
                  <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={difficultyFilter} onValueChange={setDifficultyFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Tingkat" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Semua Tingkat</SelectItem>
                {difficulties.slice(1).map((diff) => (
                  <SelectItem key={diff} value={diff}>{diff}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {(searchQuery || categoryFilter !== "all" || difficultyFilter !== "all") && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setSearchQuery("")
                setCategoryFilter("all")
                setDifficultyFilter("all")
              }}
            >
              Reset Filter
            </Button>
          )}
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredVideos.map((video) => (
          <Card key={video.id} className="hover:shadow-lg transition-shadow overflow-hidden">
            <div className="relative aspect-video bg-gray-200">
              <img
                src={video.thumbnail}
                alt={video.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                <Play className="h-16 w-16 text-white" />
              </div>
              <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-2 py-1 rounded flex items-center gap-1">
                <Clock className="h-3 w-3" />
                {video.duration}
              </div>
            </div>
            <CardHeader>
              <div className="flex items-start justify-between gap-2 mb-2">
                <span className="text-xs font-medium px-2 py-1 rounded bg-purple-100 text-purple-600">
                  {video.category}
                </span>
                <span className={`text-xs font-medium px-2 py-1 rounded ${getDifficultyColor(video.difficulty)}`}>
                  {video.difficulty}
                </span>
              </div>
              <CardTitle className="text-base line-clamp-2">{video.title}</CardTitle>
              <CardDescription className="text-sm">{video.channel}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 line-clamp-2 mb-4">
                {video.description}
              </p>
              <a href={video.url} target="_blank" rel="noopener noreferrer">
                <Button className="w-full" size="sm">
                  <ExternalLink className="mr-2 h-4 w-4" />
                  Tonton Video
                </Button>
              </a>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredVideos.length === 0 && (
        <Card className="border-dashed">
          <CardContent className="p-12 text-center">
            <Search className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">Tidak ada video yang sesuai dengan filter Anda.</p>
            <Button
              variant="outline"
              className="mt-4"
              onClick={() => {
                setSearchQuery("")
                setCategoryFilter("all")
                setDifficultyFilter("all")
              }}
            >
              Reset Filter
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { toast } from "@/hooks/use-toast"
import {
  MapPin,
  Loader2,
  Sparkles,
  TrendingUp,
  Droplets,
  Calendar,
  DollarSign,
  AlertTriangle,
  CheckCircle2,
  Leaf,
} from "lucide-react"

interface CropRecommendation {
  crop_name: string
  suitability_score: number
  reasons: string[]
  ideal_temperature: string
  ideal_rainfall: string
  water_requirement: string
  harvest_duration: string
  difficulty_level: string
  estimated_capital: string
  profit_potential: string
  main_risks: string[]
  planting_recommendation: string
  care_tips: string[]
}

interface RecommendationResult {
  location_summary: string
  weather_summary: string
  recommendations: CropRecommendation[]
  general_advice: string[]
  disclaimer: string
}

export default function CropRecommendationPage() {
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [recommendationResult, setRecommendationResult] = useState<RecommendationResult | null>(null)

  const [formData, setFormData] = useState({
    province: "",
    city: "",
    district: "",
    landArea: "",
    soilType: "",
    elevation: "",
    waterAvailability: "",
    irrigationSystem: "",
    plantingSeason: "",
    availableCapital: "",
    farmingGoal: "komersial",
    desiredHarvestDuration: "",
  })

  const handleFormChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleRecommend = async () => {
    if (!formData.province || !formData.city || !formData.landArea) {
      toast({
        title: "Data Belum Lengkap",
        description: "Provinsi, kota/kabupaten, dan luas lahan wajib diisi.",
        variant: "destructive",
      })
      return
    }

    setIsAnalyzing(true)
    setRecommendationResult(null)

    try {
      const response = await fetch("/api/ai/crop-recommendation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "Rekomendasi gagal")
      }

      setRecommendationResult(data.recommendation)

      const history = JSON.parse(localStorage.getItem("aiHistory") || "[]")
      localStorage.setItem(
        "aiHistory",
        JSON.stringify([
          {
            id: data.recommendation_id || crypto.randomUUID(),
            type: "crop-recommendation",
            title: `Rekomendasi untuk ${formData.city}`,
            cropName: data.recommendation.recommendations[0]?.crop_name || "Multiple",
            confidence: data.recommendation.recommendations[0]?.suitability_score || 0,
            createdAt: new Date().toISOString(),
            data: data.recommendation,
          },
          ...history,
        ])
      )

      toast({
        title: "Rekomendasi Selesai",
        description: "Hasil rekomendasi tanaman telah tersedia.",
      })
    } catch (error) {
      console.error("Recommendation error:", error)
      toast({
        title: "Rekomendasi Gagal",
        description: error instanceof Error ? error.message : "Terjadi kesalahan saat menganalisis.",
        variant: "destructive",
      })
    } finally {
      setIsAnalyzing(false)
    }
  }

  const handleReset = () => {
    setFormData({
      province: "",
      city: "",
      district: "",
      landArea: "",
      soilType: "",
      elevation: "",
      waterAvailability: "",
      irrigationSystem: "",
      plantingSeason: "",
      availableCapital: "",
      farmingGoal: "komersial",
      desiredHarvestDuration: "",
    })
    setRecommendationResult(null)
  }

  const getScoreColor = (score: number) => {
    if (score >= 85) return "text-green-600 bg-green-50"
    if (score >= 70) return "text-blue-600 bg-blue-50"
    if (score >= 60) return "text-yellow-600 bg-yellow-50"
    return "text-orange-600 bg-orange-50"
  }

  const getDifficultyColor = (level: string) => {
    switch (level.toLowerCase()) {
      case "mudah": return "bg-green-100 text-green-700"
      case "sedang": return "bg-yellow-100 text-yellow-700"
      case "sulit": return "bg-red-100 text-red-700"
      default: return "bg-gray-100 text-gray-700"
    }
  }

  const getProfitColor = (potential: string) => {
    switch (potential.toLowerCase()) {
      case "tinggi": return "text-green-600"
      case "sedang": return "text-blue-600"
      case "rendah": return "text-orange-600"
      default: return "text-gray-600"
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="h-6 w-6 text-blue-600" />
          <span className="text-sm font-medium text-blue-600">AI-Powered</span>
        </div>
        <h1 className="text-3xl font-bold text-gray-900">Rekomendasi Tanaman</h1>
        <p className="mt-2 text-gray-600">
          Temukan tanaman yang paling cocok untuk lokasi dan kondisi lahan Anda berdasarkan analisis AI.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                Lokasi Lahan
              </CardTitle>
              <CardDescription>
                Masukkan informasi lokasi untuk mendapatkan rekomendasi yang akurat
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="province">Provinsi *</Label>
                  <Input
                    id="province"
                    placeholder="Jawa Barat"
                    value={formData.province}
                    onChange={(e) => handleFormChange("province", e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="city">Kota/Kabupaten *</Label>
                  <Input
                    id="city"
                    placeholder="Bandung"
                    value={formData.city}
                    onChange={(e) => handleFormChange("city", e.target.value)}
                  />
                </div>

                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="district">Kecamatan</Label>
                  <Input
                    id="district"
                    placeholder="Cibiru (opsional)"
                    value={formData.district}
                    onChange={(e) => handleFormChange("district", e.target.value)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Kondisi Lahan</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="landArea">Luas Lahan *</Label>
                  <Input
                    id="landArea"
                    placeholder="1.5 ha"
                    value={formData.landArea}
                    onChange={(e) => handleFormChange("landArea", e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="soilType">Jenis Tanah</Label>
                  <Input
                    id="soilType"
                    placeholder="Lempung, berpasir, dll"
                    value={formData.soilType}
                    onChange={(e) => handleFormChange("soilType", e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="elevation">Ketinggian (mdpl)</Label>
                  <Input
                    id="elevation"
                    type="number"
                    placeholder="500"
                    value={formData.elevation}
                    onChange={(e) => handleFormChange("elevation", e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="waterAvailability">Ketersediaan Air</Label>
                  <Select
                    value={formData.waterAvailability}
                    onValueChange={(value) => handleFormChange("waterAvailability", value)}
                  >
                    <SelectTrigger id="waterAvailability">
                      <SelectValue placeholder="Pilih ketersediaan" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="berlimpah">Berlimpah</SelectItem>
                      <SelectItem value="cukup">Cukup</SelectItem>
                      <SelectItem value="terbatas">Terbatas</SelectItem>
                      <SelectItem value="minim">Minim</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="irrigationSystem">Sistem Irigasi</Label>
                  <Input
                    id="irrigationSystem"
                    placeholder="Tetes, sprinkler, manual"
                    value={formData.irrigationSystem}
                    onChange={(e) => handleFormChange("irrigationSystem", e.target.value)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Preferensi</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">

                <div className="space-y-2">
                  <Label htmlFor="plantingSeason">Musim Tanam</Label>
                  <Select
                    value={formData.plantingSeason}
                    onValueChange={(value) => handleFormChange("plantingSeason", value)}
                  >
                    <SelectTrigger id="plantingSeason">
                      <SelectValue placeholder="Pilih musim" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="musim-hujan">Musim Hujan</SelectItem>
                      <SelectItem value="musim-kemarau">Musim Kemarau</SelectItem>
                      <SelectItem value="sepanjang-tahun">Sepanjang Tahun</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="availableCapital">Modal Tersedia</Label>
                  <Input
                    id="availableCapital"
                    placeholder="Rp 10 juta"
                    value={formData.availableCapital}
                    onChange={(e) => handleFormChange("availableCapital", e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="farmingGoal">Tujuan Penanaman</Label>
                  <Select
                    value={formData.farmingGoal}
                    onValueChange={(value) => handleFormChange("farmingGoal", value)}
                  >
                    <SelectTrigger id="farmingGoal">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="komersial">Komersial</SelectItem>
                      <SelectItem value="subsisten">Subsisten</SelectItem>
                      <SelectItem value="campuran">Campuran</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="desiredHarvestDuration">Durasi Panen yang Diinginkan</Label>
                  <Input
                    id="desiredHarvestDuration"
                    placeholder="3-4 bulan, jangka pendek"
                    value={formData.desiredHarvestDuration}
                    onChange={(e) => handleFormChange("desiredHarvestDuration", e.target.value)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="flex gap-3">
            <Button
              onClick={handleRecommend}
              disabled={!formData.province || !formData.city || !formData.landArea || isAnalyzing}
              className="flex-1"
              size="lg"
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Menganalisis...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-5 w-5" />
                  Dapatkan Rekomendasi
                </>
              )}
            </Button>

            <Button
              onClick={handleReset}
              variant="outline"
              size="lg"
              disabled={isAnalyzing}
            >
              Reset
            </Button>
          </div>
        </div>

        <div className="space-y-6">
          {isAnalyzing && (
            <Card className="border-blue-200 bg-blue-50">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
                  <div>
                    <p className="font-medium text-gray-900">Menganalisis lokasi dan kondisi...</p>
                    <p className="text-sm text-gray-600">
                      AI sedang mencocokkan tanaman terbaik untuk wilayah Anda
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {recommendationResult && (
            <div className="space-y-4">
              <Card className="bg-gradient-to-br from-blue-50 to-green-50 border-blue-200">
                <CardHeader>
                  <CardTitle>Hasil Analisis Lokasi</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 bg-white rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <MapPin className="h-5 w-5 text-blue-600" />
                      <span className="font-medium text-gray-900">Kondisi Lokasi</span>
                    </div>
                    <p className="text-sm text-gray-700">{recommendationResult.location_summary}</p>
                  </div>

                  <div className="p-4 bg-white rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Droplets className="h-5 w-5 text-blue-600" />
                      <span className="font-medium text-gray-900">Kondisi Cuaca</span>
                    </div>
                    <p className="text-sm text-gray-700">{recommendationResult.weather_summary}</p>
                  </div>
                </CardContent>
              </Card>

              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-4">
                  Rekomendasi Tanaman ({recommendationResult.recommendations.length})
                </h2>
                <div className="space-y-4">
                  {recommendationResult.recommendations.map((crop, index) => (
                    <Card key={index} className="hover:shadow-lg transition-shadow">
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 text-green-600 font-bold">
                              #{index + 1}
                            </div>
                            <div>
                              <CardTitle className="text-xl">{crop.crop_name}</CardTitle>
                              <CardDescription className="flex items-center gap-2 mt-1">
                                <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${getDifficultyColor(crop.difficulty_level)}`}>
                                  {crop.difficulty_level}
                                </span>
                                <span className="text-xs text-gray-500">
                                  {crop.harvest_duration}
                                </span>
                              </CardDescription>
                            </div>
                          </div>
                          <div className={`rounded-full px-3 py-1 text-sm font-medium ${getScoreColor(crop.suitability_score)}`}>
                            {crop.suitability_score}% Cocok
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div>
                          <h4 className="font-medium text-gray-900 mb-2">Alasan Direkomendasikan:</h4>
                          <ul className="space-y-1">
                            {crop.reasons.map((reason, idx) => (
                              <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                                <CheckCircle2 className="h-4 w-4 text-green-600 flex-shrink-0 mt-0.5" />
                                <span>{reason}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="grid grid-cols-2 gap-3 p-3 bg-gray-50 rounded-lg text-sm">
                          <div>
                            <p className="text-gray-600">Suhu Ideal</p>
                            <p className="font-medium text-gray-900">{crop.ideal_temperature}</p>
                          </div>
                          <div>
                            <p className="text-gray-600">Curah Hujan Ideal</p>
                            <p className="font-medium text-gray-900">{crop.ideal_rainfall}</p>
                          </div>
                          <div>
                            <p className="text-gray-600">Kebutuhan Air</p>
                            <p className="font-medium text-gray-900 capitalize">{crop.water_requirement}</p>
                          </div>
                          <div>
                            <p className="text-gray-600">Potensi Keuntungan</p>
                            <p className={`font-medium capitalize ${getProfitColor(crop.profit_potential)}`}>
                              {crop.profit_potential}
                            </p>
                          </div>
                        </div>

                        <div className="p-3 bg-blue-50 rounded-lg">
                          <div className="flex items-center gap-2 mb-2">
                            <DollarSign className="h-4 w-4 text-blue-600" />
                            <span className="text-sm font-medium text-gray-900">Estimasi Modal</span>
                          </div>
                          <p className="text-sm text-gray-700">{crop.estimated_capital}</p>
                        </div>

                        {crop.main_risks.length > 0 && (
                          <div>
                            <h4 className="font-medium text-gray-900 mb-2">Risiko Utama:</h4>
                            <ul className="space-y-1">
                              {crop.main_risks.map((risk, idx) => (
                                <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                                  <AlertTriangle className="h-4 w-4 text-yellow-600 flex-shrink-0 mt-0.5" />
                                  <span>{risk}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        <div className="p-3 bg-green-50 rounded-lg">
                          <div className="flex items-center gap-2 mb-2">
                            <Calendar className="h-4 w-4 text-green-600" />
                            <span className="text-sm font-medium text-gray-900">Rekomendasi Tanam</span>
                          </div>
                          <p className="text-sm text-gray-700">{crop.planting_recommendation}</p>
                        </div>

                        {crop.care_tips.length > 0 && (
                          <div>
                            <h4 className="font-medium text-gray-900 mb-2">Tips Perawatan:</h4>
                            <ul className="space-y-1">
                              {crop.care_tips.map((tip, idx) => (
                                <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                                  <Leaf className="h-4 w-4 text-green-600 flex-shrink-0 mt-0.5" />
                                  <span>{tip}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              {recommendationResult.general_advice.length > 0 && (
                <Card className="bg-blue-50 border-blue-200">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Sparkles className="h-5 w-5 text-blue-600" />
                      Saran Umum
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {recommendationResult.general_advice.map((advice, index) => (
                        <li key={index} className="flex items-start gap-2 text-sm text-gray-700">
                          <CheckCircle2 className="h-4 w-4 text-blue-600 flex-shrink-0 mt-0.5" />
                          <span>{advice}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              )}

              <Card className="border-gray-200 bg-gray-50">
                <CardContent className="p-4">
                  <div className="flex gap-3">
                    <AlertTriangle className="h-5 w-5 text-gray-600 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-gray-700">
                      {recommendationResult.disclaimer}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {!isAnalyzing && !recommendationResult && (
            <Card className="border-dashed">
              <CardContent className="p-12 text-center">
                <MapPin className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">
                  Lengkapi data lokasi dan klik "Dapatkan Rekomendasi" untuk melihat hasil
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}

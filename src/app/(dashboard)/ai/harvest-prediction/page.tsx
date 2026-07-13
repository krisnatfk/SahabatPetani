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
  Leaf,
  Loader2,
  Calendar,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Sparkles,
} from "lucide-react"

interface PredictionResult {
  estimated_harvest_date: string
  days_until_harvest: number
  estimated_yield_total: string
  estimated_yield_per_hectare: string
  yield_unit: string
  confidence_level: number
  growth_stage: string
  supporting_factors: string[]
  risk_factors: string[]
  recommendations: string[]
  pre_harvest_schedule: Array<{
    activity: string
    timing: string
    priority: string
  }>
  weather_alerts: string[]
  yield_optimization_tips: string[]
  disclaimer: string
}

export default function HarvestPredictionPage() {
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [predictionResult, setPredictionResult] = useState<PredictionResult | null>(null)

  const [formData, setFormData] = useState({
    cropType: "",
    cropVariety: "",
    landArea: "",
    landUnit: "ha",
    location: "",
    plantingDate: "",
    cropAge: "",
    soilType: "",
    irrigationSystem: "",
    seedAmount: "",
    fertilizer: "",
    wateringFrequency: "",
    plantCondition: "baik",
    pestHistory: "",
    notes: "",
  })

  const handleFormChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handlePredict = async () => {
    if (!formData.cropType || !formData.landArea || !formData.plantingDate) {
      toast({
        title: "Data Belum Lengkap",
        description: "Jenis tanaman, luas lahan, dan tanggal tanam wajib diisi.",
        variant: "destructive",
      })
      return
    }

    setIsAnalyzing(true)
    setPredictionResult(null)

    try {
      const response = await fetch("/api/ai/harvest-prediction", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "Prediksi gagal")
      }

      setPredictionResult(data.prediction)

      const history = JSON.parse(localStorage.getItem("aiHistory") || "[]")
      localStorage.setItem(
        "aiHistory",
        JSON.stringify([
          {
            id: data.prediction_id || crypto.randomUUID(),
            type: "harvest-prediction",
            title: `Prediksi Panen ${formData.cropType}`,
            cropName: formData.cropType,
            confidence: data.prediction.confidence_level,
            createdAt: new Date().toISOString(),
            data: data.prediction,
          },
          ...history,
        ])
      )

      toast({
        title: "Prediksi Selesai",
        description: "Hasil prediksi panen telah tersedia.",
      })
    } catch (error) {
      console.error("Prediction error:", error)
      toast({
        title: "Prediksi Gagal",
        description: error instanceof Error ? error.message : "Terjadi kesalahan saat memprediksi.",
        variant: "destructive",
      })
    } finally {
      setIsAnalyzing(false)
    }
  }

  const handleReset = () => {
    setFormData({
      cropType: "",
      cropVariety: "",
      landArea: "",
      landUnit: "ha",
      location: "",
      plantingDate: "",
      cropAge: "",
      soilType: "",
      irrigationSystem: "",
      seedAmount: "",
      fertilizer: "",
      wateringFrequency: "",
      plantCondition: "baik",
      pestHistory: "",
      notes: "",
    })
    setPredictionResult(null)
  }

  const getConfidenceColor = (level: number) => {
    if (level >= 80) return "text-green-600 bg-green-50"
    if (level >= 60) return "text-yellow-600 bg-yellow-50"
    return "text-red-600 bg-red-50"
  }

  const getPriorityColor = (priority: string) => {
    switch (priority.toLowerCase()) {
      case "high": return "bg-red-100 text-red-700"
      case "medium": return "bg-yellow-100 text-yellow-700"
      case "low": return "bg-blue-100 text-blue-700"
      default: return "bg-gray-100 text-gray-700"
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="h-6 w-6 text-green-600" />
          <span className="text-sm font-medium text-green-600">AI-Powered</span>
        </div>
        <h1 className="text-3xl font-bold text-gray-900">Prediksi Hasil Panen</h1>
        <p className="mt-2 text-gray-600">
          Dapatkan prediksi hasil panen berdasarkan data tanaman, lahan, dan kondisi pertanian Anda.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Data Tanaman</CardTitle>
              <CardDescription>
                Masukkan informasi lengkap untuk prediksi yang lebih akurat
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="cropType">Jenis Tanaman *</Label>
                  <Input
                    id="cropType"
                    placeholder="Padi, Jagung, Cabai"
                    value={formData.cropType}
                    onChange={(e) => handleFormChange("cropType", e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="cropVariety">Varietas</Label>
                  <Input
                    id="cropVariety"
                    placeholder="IR64, Hibrida, dll"
                    value={formData.cropVariety}
                    onChange={(e) => handleFormChange("cropVariety", e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="landArea">Luas Lahan *</Label>
                  <Input
                    id="landArea"
                    type="number"
                    placeholder="1.5"
                    value={formData.landArea}
                    onChange={(e) => handleFormChange("landArea", e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="landUnit">Satuan Luas</Label>
                  <Select
                    value={formData.landUnit}
                    onValueChange={(value) => handleFormChange("landUnit", value)}
                  >
                    <SelectTrigger id="landUnit">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ha">Hektare</SelectItem>
                      <SelectItem value="m2">Meter Persegi</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="location">Lokasi</Label>
                  <Input
                    id="location"
                    placeholder="Kota/Kabupaten"
                    value={formData.location}
                    onChange={(e) => handleFormChange("location", e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="plantingDate">Tanggal Tanam *</Label>
                  <Input
                    id="plantingDate"
                    type="date"
                    value={formData.plantingDate}
                    onChange={(e) => handleFormChange("plantingDate", e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="cropAge">Umur Tanaman (hari)</Label>
                  <Input
                    id="cropAge"
                    type="number"
                    placeholder="30"
                    value={formData.cropAge}
                    onChange={(e) => handleFormChange("cropAge", e.target.value)}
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
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Kondisi Pertanian</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="irrigationSystem">Sistem Irigasi</Label>
                  <Input
                    id="irrigationSystem"
                    placeholder="Tetes, sprinkler, manual"
                    value={formData.irrigationSystem}
                    onChange={(e) => handleFormChange("irrigationSystem", e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="seedAmount">Jumlah Bibit</Label>
                  <Input
                    id="seedAmount"
                    placeholder="20 kg"
                    value={formData.seedAmount}
                    onChange={(e) => handleFormChange("seedAmount", e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="fertilizer">Pupuk yang Digunakan</Label>
                  <Input
                    id="fertilizer"
                    placeholder="NPK, Urea, Organik"
                    value={formData.fertilizer}
                    onChange={(e) => handleFormChange("fertilizer", e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="wateringFrequency">Frekuensi Penyiraman</Label>
                  <Input
                    id="wateringFrequency"
                    placeholder="2x sehari, setiap 3 hari"
                    value={formData.wateringFrequency}
                    onChange={(e) => handleFormChange("wateringFrequency", e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="plantCondition">Kondisi Tanaman</Label>
                  <Select
                    value={formData.plantCondition}
                    onValueChange={(value) => handleFormChange("plantCondition", value)}
                  >
                    <SelectTrigger id="plantCondition">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="sangat-baik">Sangat Baik</SelectItem>
                      <SelectItem value="baik">Baik</SelectItem>
                      <SelectItem value="cukup">Cukup</SelectItem>
                      <SelectItem value="kurang">Kurang Baik</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="pestHistory">Riwayat Serangan Hama</Label>
                  <Input
                    id="pestHistory"
                    placeholder="Wereng, tikus, tidak ada"
                    value={formData.pestHistory}
                    onChange={(e) => handleFormChange("pestHistory", e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="notes">Catatan Tambahan</Label>
                <Textarea
                  id="notes"
                  placeholder="Informasi tambahan yang relevan..."
                  value={formData.notes}
                  onChange={(e) => handleFormChange("notes", e.target.value)}
                  rows={4}
                />
              </div>
            </CardContent>
          </Card>

          <div className="flex gap-3">
            <Button
              onClick={handlePredict}
              disabled={!formData.cropType || !formData.landArea || !formData.plantingDate || isAnalyzing}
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
                  Prediksi Sekarang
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
                    <p className="font-medium text-gray-900">Menganalisis data...</p>
                    <p className="text-sm text-gray-600">
                      AI sedang memproses data pertanian Anda
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {predictionResult && (
            <div className="space-y-4">
              <Card className="border-green-200 bg-gradient-to-br from-green-50 to-blue-50">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-xl">Hasil Prediksi</CardTitle>
                      <CardDescription className="mt-1">
                        {formData.cropType} {formData.cropVariety && `(${formData.cropVariety})`}
                      </CardDescription>
                    </div>
                    <div className={`rounded-full px-3 py-1 text-sm font-medium ${getConfidenceColor(predictionResult.confidence_level)}`}>
                      {predictionResult.confidence_level}% Keyakinan
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="flex items-center gap-3 p-4 bg-white rounded-lg">
                      <Calendar className="h-8 w-8 text-green-600" />
                      <div>
                        <p className="text-sm text-gray-600">Perkiraan Panen</p>
                        <p className="text-lg font-bold text-gray-900">
                          {new Date(predictionResult.estimated_harvest_date).toLocaleDateString("id-ID", {
                            day: "numeric",
                            month: "long",
                            year: "numeric",
                          })}
                        </p>
                        <p className="text-xs text-gray-500">
                          {predictionResult.days_until_harvest} hari lagi
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 p-4 bg-white rounded-lg">
                      <Leaf className="h-8 w-8 text-blue-600" />
                      <div>
                        <p className="text-sm text-gray-600">Estimasi Hasil</p>
                        <p className="text-lg font-bold text-gray-900">
                          {predictionResult.estimated_yield_total} {predictionResult.yield_unit}
                        </p>
                        <p className="text-xs text-gray-500">
                          {predictionResult.estimated_yield_per_hectare} {predictionResult.yield_unit}/ha
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-white rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <TrendingUp className="h-5 w-5 text-green-600" />
                      <span className="font-medium text-gray-900">Tahap Pertumbuhan</span>
                    </div>
                    <p className="text-sm text-gray-700 capitalize">{predictionResult.growth_stage}</p>
                  </div>
                </CardContent>
              </Card>

              {predictionResult.supporting_factors.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <CheckCircle2 className="h-5 w-5 text-green-600" />
                      Faktor Pendukung
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {predictionResult.supporting_factors.map((factor, index) => (
                        <li key={index} className="flex items-start gap-2 text-sm text-gray-700">
                          <CheckCircle2 className="h-4 w-4 text-green-600 flex-shrink-0 mt-0.5" />
                          <span>{factor}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              )}

              {predictionResult.risk_factors.length > 0 && (
                <Card className="border-yellow-200">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <AlertTriangle className="h-5 w-5 text-yellow-600" />
                      Faktor Risiko
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {predictionResult.risk_factors.map((risk, index) => (
                        <li key={index} className="flex items-start gap-2 text-sm text-gray-700">
                          <AlertTriangle className="h-4 w-4 text-yellow-600 flex-shrink-0 mt-0.5" />
                          <span>{risk}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              )}

              {predictionResult.recommendations.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Sparkles className="h-5 w-5 text-blue-600" />
                      Rekomendasi
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {predictionResult.recommendations.map((rec, index) => (
                        <li key={index} className="flex items-start gap-2 text-sm text-gray-700">
                          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-100 text-blue-600 text-xs font-bold flex-shrink-0">
                            {index + 1}
                          </span>
                          <span>{rec}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              )}

              {predictionResult.pre_harvest_schedule.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Clock className="h-5 w-5 text-purple-600" />
                      Jadwal Pra-Panen
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {predictionResult.pre_harvest_schedule.map((item, index) => (
                        <div key={index} className="flex items-start gap-3 p-3 border rounded-lg">
                          <Calendar className="h-5 w-5 text-gray-600 flex-shrink-0 mt-0.5" />
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <p className="font-medium text-gray-900">{item.activity}</p>
                              <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${getPriorityColor(item.priority)}`}>
                                {item.priority}
                              </span>
                            </div>
                            <p className="text-sm text-gray-600">{item.timing}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {predictionResult.weather_alerts.length > 0 && (
                <Card className="border-orange-200 bg-orange-50">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <AlertTriangle className="h-5 w-5 text-orange-600" />
                      Peringatan Cuaca
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {predictionResult.weather_alerts.map((alert, index) => (
                        <li key={index} className="flex items-start gap-2 text-sm text-gray-700">
                          <AlertTriangle className="h-4 w-4 text-orange-600 flex-shrink-0 mt-0.5" />
                          <span>{alert}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              )}

              {predictionResult.yield_optimization_tips.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <TrendingUp className="h-5 w-5 text-green-600" />
                      Tips Optimalisasi Hasil
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {predictionResult.yield_optimization_tips.map((tip, index) => (
                        <li key={index} className="flex items-start gap-2 text-sm text-gray-700">
                          <CheckCircle2 className="h-4 w-4 text-green-600 flex-shrink-0 mt-0.5" />
                          <span>{tip}</span>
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
                      {predictionResult.disclaimer}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {!isAnalyzing && !predictionResult && (
            <Card className="border-dashed">
              <CardContent className="p-12 text-center">
                <Leaf className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">
                  Lengkapi data tanaman dan klik "Prediksi Sekarang" untuk melihat hasil
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}

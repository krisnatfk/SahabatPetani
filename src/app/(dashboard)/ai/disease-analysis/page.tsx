"use client"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { toast } from "@/hooks/use-toast"
import {
  Upload,
  Camera,
  Loader2,
  AlertTriangle,
  CheckCircle2,
  Info,
  Image as ImageIcon,
} from "lucide-react"

interface AnalysisResult {
  plant_name: string
  detected_symptoms: string[]
  possible_disease: string
  alternative_diagnoses: string[]
  confidence_level: number
  severity: string
  possible_causes: string[]
  initial_actions: string[]
  organic_treatment: string[]
  general_treatment: string[]
  prevention: string[]
  monitoring_schedule: string[]
  expert_consultation_required: boolean
  disclaimer: string
}

export default function DiseaseAnalysisPage() {
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null)

  const [formData, setFormData] = useState({
    cropName: "",
    plantPart: "",
    cropAge: "",
    symptomDuration: "",
    description: "",
    location: "",
  })

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    // Validate file type
    const validTypes = ["image/jpeg", "image/jpg", "image/png", "image/webp"]
    if (!validTypes.includes(file.type)) {
      toast({
        title: "Tipe File Tidak Valid",
        description: "Hanya file JPG, PNG, dan WEBP yang diperbolehkan.",
        variant: "destructive",
      })
      return
    }

    // Validate file size (max 10MB)
    const maxSize = 10 * 1024 * 1024
    if (file.size > maxSize) {
      toast({
        title: "Ukuran File Terlalu Besar",
        description: "Ukuran maksimal file adalah 10MB.",
        variant: "destructive",
      })
      return
    }

    setImageFile(file)

    // Create preview
    const reader = new FileReader()
    reader.onloadend = () => {
      setImagePreview(reader.result as string)
    }
    reader.readAsDataURL(file)
  }

  const handleFormChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleAnalyze = async () => {
    if (!imageFile) {
      toast({
        title: "Gambar Belum Dipilih",
        description: "Silakan pilih gambar tanaman terlebih dahulu.",
        variant: "destructive",
      })
      return
    }

    setIsAnalyzing(true)
    setAnalysisResult(null)

    try {
      const formDataToSend = new FormData()
      formDataToSend.append("image", imageFile)
      formDataToSend.append("cropName", formData.cropName)
      formDataToSend.append("plantPart", formData.plantPart)
      formDataToSend.append("cropAge", formData.cropAge)
      formDataToSend.append("symptomDuration", formData.symptomDuration)
      formDataToSend.append("location", formData.location)

      const response = await fetch("/api/ai/disease-analysis", {
        method: "POST",
        body: formDataToSend,
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "Analisis gagal")
      }

      setAnalysisResult(data.analysis)

      const history = JSON.parse(localStorage.getItem("aiHistory") || "[]")
      localStorage.setItem(
        "aiHistory",
        JSON.stringify([
          {
            id: data.analysis_id || crypto.randomUUID(),
            type: "disease-analysis",
            title: data.analysis.possible_disease,
            cropName: data.analysis.plant_name,
            confidence: data.analysis.confidence_level,
            createdAt: new Date().toISOString(),
            data: data.analysis,
          },
          ...history,
        ])
      )

      toast({
        title: "Analisis Selesai",
        description: "Hasil analisis penyakit tanaman telah tersedia.",
      })
    } catch (error) {
      console.error("Analysis error:", error)
      toast({
        title: "Analisis Gagal",
        description: error instanceof Error ? error.message : "Terjadi kesalahan saat menganalisis gambar.",
        variant: "destructive",
      })
    } finally {
      setIsAnalyzing(false)
    }
  }

  const handleReset = () => {
    setImageFile(null)
    setImagePreview(null)
    setAnalysisResult(null)
    setFormData({
      cropName: "",
      plantPart: "",
      cropAge: "",
      symptomDuration: "",
      description: "",
      location: "",
    })
  }

  const getSeverityColor = (severity: string) => {
    switch (severity.toLowerCase()) {
      case "ringan":
        return "text-green-600 bg-green-50"
      case "sedang":
        return "text-yellow-600 bg-yellow-50"
      case "berat":
        return "text-red-600 bg-red-50"
      default:
        return "text-gray-600 bg-gray-50"
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Analisis Penyakit Tanaman</h1>
        <p className="mt-2 text-gray-600">
          Upload foto tanaman yang sakit untuk mendapatkan identifikasi penyakit dan rekomendasi penanganan.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        {/* Upload Form */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Upload Gambar Tanaman</CardTitle>
              <CardDescription>
                Ambil foto yang jelas dari bagian tanaman yang menunjukkan gejala penyakit
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Image Preview */}
              {imagePreview ? (
                <div className="relative aspect-square w-full overflow-hidden rounded-lg border-2 border-dashed border-gray-300">
                  <Image
                    src={imagePreview}
                    alt="Preview"
                    fill
                    className="object-cover"
                  />
                  <button
                    onClick={() => {
                      setImageFile(null)
                      setImagePreview(null)
                    }}
                    className="absolute right-2 top-2 rounded-full bg-white p-2 shadow-lg hover:bg-gray-100"
                  >
                    <AlertTriangle className="h-4 w-4 text-red-600" />
                  </button>
                </div>
              ) : (
                <label className="flex aspect-square w-full cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 hover:bg-gray-100">
                  <div className="flex flex-col items-center justify-center pb-6 pt-5">
                    <ImageIcon className="mb-3 h-12 w-12 text-gray-400" />
                    <p className="mb-2 text-sm text-gray-500">
                      <span className="font-semibold">Klik untuk upload</span> atau drag & drop
                    </p>
                    <p className="text-xs text-gray-500">PNG, JPG, WEBP (MAX. 10MB)</p>
                  </div>
                  <input
                    type="file"
                    className="hidden"
                    accept="image/jpeg,image/jpg,image/png,image/webp"
                    onChange={handleImageSelect}
                  />
                </label>
              )}

              {/* Tips */}
              <div className="rounded-lg bg-blue-50 p-4">
                <div className="flex gap-3">
                  <Info className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div className="text-sm text-blue-900">
                    <p className="font-medium mb-1">Tips Foto yang Baik:</p>
                    <ul className="list-disc list-inside space-y-1 text-blue-800">
                      <li>Pastikan pencahayaan cukup dan jelas</li>
                      <li>Fokus pada bagian yang menunjukkan gejala</li>
                      <li>Hindari foto yang blur atau terlalu gelap</li>
                      <li>Ambil dari jarak yang cukup dekat</li>
                    </ul>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Additional Information */}
          <Card>
            <CardHeader>
              <CardTitle>Informasi Tambahan</CardTitle>
              <CardDescription>
                Data ini membantu meningkatkan akurasi analisis (opsional)
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="cropName">Jenis Tanaman</Label>
                <Input
                  id="cropName"
                  placeholder="Contoh: Padi, Jagung, Cabai"
                  value={formData.cropName}
                  onChange={(e) => handleFormChange("cropName", e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="plantPart">Bagian Tanaman</Label>
                <Select
                  value={formData.plantPart}
                  onValueChange={(value) => handleFormChange("plantPart", value)}
                >
                  <SelectTrigger id="plantPart">
                    <SelectValue placeholder="Pilih bagian tanaman" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="daun">Daun</SelectItem>
                    <SelectItem value="batang">Batang</SelectItem>
                    <SelectItem value="buah">Buah</SelectItem>
                    <SelectItem value="akar">Akar</SelectItem>
                    <SelectItem value="bunga">Bunga</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-2 gap-4">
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
                  <Label htmlFor="symptomDuration">Durasi Gejala</Label>
                  <Input
                    id="symptomDuration"
                    placeholder="2 hari"
                    value={formData.symptomDuration}
                    onChange={(e) => handleFormChange("symptomDuration", e.target.value)}
                  />
                </div>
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
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <Button
              onClick={handleAnalyze}
              disabled={!imageFile || isAnalyzing}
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
                  <Camera className="mr-2 h-5 w-5" />
                  Analisis Sekarang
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

        {/* Results Display */}
        <div className="space-y-6">
          {isAnalyzing && (
            <Card className="border-blue-200 bg-blue-50">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
                  <div>
                    <p className="font-medium text-gray-900">Menganalisis gambar...</p>
                    <p className="text-sm text-gray-600">
                      AI sedang mengidentifikasi penyakit tanaman Anda
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {analysisResult && (
            <div className="space-y-4">
              {/* Disease Info Card */}
              <Card className="border-green-200">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-xl">Hasil Analisis</CardTitle>
                      <CardDescription className="mt-1">
                        {analysisResult.plant_name}
                      </CardDescription>
                    </div>
                    <div className={`rounded-full px-3 py-1 text-sm font-medium ${getSeverityColor(analysisResult.severity)}`}>
                      {analysisResult.severity.charAt(0).toUpperCase() + analysisResult.severity.slice(1)}
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-lg text-gray-900 mb-2">
                      {analysisResult.possible_disease}
                    </h3>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <span>Tingkat Keyakinan:</span>
                      <div className="flex-1 bg-gray-200 rounded-full h-2 max-w-xs">
                        <div
                          className="bg-green-600 h-2 rounded-full transition-all"
                          style={{ width: `${analysisResult.confidence_level}%` }}
                        />
                      </div>
                      <span className="font-medium">{analysisResult.confidence_level}%</span>
                    </div>
                  </div>

                  {analysisResult.detected_symptoms.length > 0 && (
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Gejala yang Terdeteksi:</h4>
                      <ul className="space-y-1">
                        {analysisResult.detected_symptoms.map((symptom, index) => (
                          <li key={index} className="flex items-start gap-2 text-sm text-gray-700">
                            <CheckCircle2 className="h-4 w-4 text-green-600 flex-shrink-0 mt-0.5" />
                            <span>{symptom}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {analysisResult.alternative_diagnoses.length > 0 && (
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Diagnosis Alternatif:</h4>
                      <ul className="space-y-1">
                        {analysisResult.alternative_diagnoses.map((diagnosis, index) => (
                          <li key={index} className="flex items-start gap-2 text-sm text-gray-600">
                            <span className="text-gray-400">•</span>
                            <span>{diagnosis}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Possible Causes */}
              {analysisResult.possible_causes.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Kemungkinan Penyebab</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {analysisResult.possible_causes.map((cause, index) => (
                        <li key={index} className="flex items-start gap-2 text-sm text-gray-700">
                          <AlertTriangle className="h-4 w-4 text-yellow-600 flex-shrink-0 mt-0.5" />
                          <span>{cause}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              )}

              {/* Initial Actions */}
              {analysisResult.initial_actions.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Tindakan Segera</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {analysisResult.initial_actions.map((action, index) => (
                        <li key={index} className="flex items-start gap-2 text-sm text-gray-700">
                          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-red-100 text-red-600 text-xs font-bold flex-shrink-0">
                            {index + 1}
                          </span>
                          <span>{action}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              )}

              {/* Organic Treatment */}
              {analysisResult.organic_treatment.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Penanganan Organik</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {analysisResult.organic_treatment.map((treatment, index) => (
                        <li key={index} className="flex items-start gap-2 text-sm text-gray-700">
                          <CheckCircle2 className="h-4 w-4 text-green-600 flex-shrink-0 mt-0.5" />
                          <span>{treatment}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              )}

              {/* General Treatment */}
              {analysisResult.general_treatment.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Penanganan Umum</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {analysisResult.general_treatment.map((treatment, index) => (
                        <li key={index} className="flex items-start gap-2 text-sm text-gray-700">
                          <span className="text-blue-600">→</span>
                          <span>{treatment}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              )}

              {/* Prevention */}
              {analysisResult.prevention.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Pencegahan</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {analysisResult.prevention.map((prevention, index) => (
                        <li key={index} className="flex items-start gap-2 text-sm text-gray-700">
                          <CheckCircle2 className="h-4 w-4 text-blue-600 flex-shrink-0 mt-0.5" />
                          <span>{prevention}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              )}

              {/* Monitoring Schedule */}
              {analysisResult.monitoring_schedule.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Jadwal Pemantauan</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {analysisResult.monitoring_schedule.map((schedule, index) => (
                        <li key={index} className="flex items-start gap-2 text-sm text-gray-700">
                          <span className="text-gray-400">•</span>
                          <span>{schedule}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              )}

              {/* Expert Consultation Warning */}
              {analysisResult.expert_consultation_required && (
                <Card className="border-red-200 bg-red-50">
                  <CardContent className="p-4">
                    <div className="flex gap-3">
                      <AlertTriangle className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium text-red-900">
                          Konsultasi dengan Ahli Diperlukan
                        </p>
                        <p className="text-sm text-red-800 mt-1">
                          Berdasarkan tingkat keparahan, disarankan untuk berkonsultasi
                          dengan penyuluh pertanian atau ahli tanaman untuk penanganan lebih lanjut.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Disclaimer */}
              <Card className="border-gray-200 bg-gray-50">
                <CardContent className="p-4">
                  <div className="flex gap-3">
                    <Info className="h-5 w-5 text-gray-600 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-gray-700">
                      {analysisResult.disclaimer}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {!isAnalyzing && !analysisResult && (
            <Card className="border-dashed">
              <CardContent className="p-12 text-center">
                <ImageIcon className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">
                  Upload gambar dan klik "Analisis Sekarang" untuk melihat hasil
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}

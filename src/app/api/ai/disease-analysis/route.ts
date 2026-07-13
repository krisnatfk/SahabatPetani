import { NextRequest, NextResponse } from "next/server"
import { analyzeImage } from "@/lib/openai/client"

export async function POST(request: NextRequest) {
  try {
    // Parse form data
    const formData = await request.formData()
    const imageFile = formData.get("image") as File
    const cropName = formData.get("cropName") as string
    const plantPart = formData.get("plantPart") as string
    const cropAge = formData.get("cropAge") as string
    const symptomDuration = formData.get("symptomDuration") as string
    const location = formData.get("location") as string

    if (!imageFile) {
      return NextResponse.json(
        { error: "Image file is required" },
        { status: 400 }
      )
    }

    // Validate file type
    const validTypes = ["image/jpeg", "image/jpg", "image/png", "image/webp"]
    if (!validTypes.includes(imageFile.type)) {
      return NextResponse.json(
        { error: "Invalid file type. Only JPG, PNG, and WEBP are allowed." },
        { status: 400 }
      )
    }

    // Validate file size (max 10MB)
    const maxSize = 10 * 1024 * 1024
    if (imageFile.size > maxSize) {
      return NextResponse.json(
        { error: "File size too large. Maximum 10MB allowed." },
        { status: 400 }
      )
    }

    // Convert image to base64
    const bytes = await imageFile.arrayBuffer()
    const buffer = Buffer.from(bytes)
    const base64Image = buffer.toString("base64")

    // Prepare prompt for OpenAI
    const prompt = `Anda adalah ahli pertanian dan patologi tanaman. Analisis gambar tanaman berikut dan berikan diagnosis penyakit tanaman.

Informasi tambahan:
- Jenis tanaman: ${cropName || "tidak disebutkan"}
- Bagian tanaman: ${plantPart || "tidak disebutkan"}
- Umur tanaman: ${cropAge || "tidak disebutkan"} hari
- Durasi gejala: ${symptomDuration || "tidak disebutkan"}
- Lokasi: ${location || "tidak disebutkan"}

Berikan respons dalam format JSON dengan struktur berikut:
{
  "plant_name": "nama tanaman yang terdeteksi",
  "detected_symptoms": ["gejala 1", "gejala 2", ...],
  "possible_disease": "nama penyakit yang paling mungkin",
  "alternative_diagnoses": ["diagnosis alternatif 1", "diagnosis alternatif 2"],
  "confidence_level": 85,
  "severity": "ringan/sedang/berat",
  "possible_causes": ["penyebab 1", "penyebab 2", ...],
  "initial_actions": ["tindakan awal 1", "tindakan awal 2", ...],
  "organic_treatment": ["penanganan organik 1", "penanganan organik 2", ...],
  "general_treatment": ["penanganan umum 1", "penanganan umum 2", ...],
  "prevention": ["pencegahan 1", "pencegahan 2", ...],
  "monitoring_schedule": ["pemantauan 1", "pemantauan 2", ...],
  "expert_consultation_required": true/false,
  "disclaimer": "Analisis AI bukan pengganti pemeriksaan langsung oleh ahli."
}

Pastikan:
1. Confidence level adalah angka 0-100
2. Severity harus salah satu: "ringan", "sedang", atau "berat"
3. Berikan minimal 3 tindakan untuk setiap kategori treatment
4. Jika gambar tidak jelas atau tidak menunjukkan tanaman, set confidence_level rendah dan jelaskan di possible_disease
5. Jangan memberikan instruksi penggunaan pestisida kimia yang spesifik tanpa verifikasi ahli
6. Selalu sertakan disclaimer tentang konsultasi dengan penyuluh pertanian`

    // Call OpenAI Vision API
    const analysisResult = await analyzeImage(base64Image, prompt)

    if (!analysisResult) {
      return NextResponse.json(
        { error: "Failed to analyze image. Please try again." },
        { status: 500 }
      )
    }

    // Parse JSON response
    let parsedResult
    try {
      // Extract JSON from response (might be wrapped in markdown code blocks)
      const jsonMatch = analysisResult.match(/\{[\s\S]*\}/)
      if (jsonMatch) {
        parsedResult = JSON.parse(jsonMatch[0])
      } else {
        parsedResult = JSON.parse(analysisResult)
      }
    } catch (parseError) {
      console.error("JSON parse error:", parseError)
      return NextResponse.json(
        {
          error: "Failed to parse AI response",
          raw_response: analysisResult
        },
        { status: 500 }
      )
    }

    // Validate required fields
    if (!parsedResult.possible_disease || !parsedResult.confidence_level) {
      return NextResponse.json(
        {
          error: "Invalid AI response format",
          raw_response: analysisResult
        },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      analysis: parsedResult,
      analysis_id: crypto.randomUUID(),
    })

  } catch (error) {
    console.error("Disease analysis error:", error)
    return NextResponse.json(
      {
        error: "An unexpected error occurred",
        details: error instanceof Error ? error.message : "Unknown error"
      },
      { status: 500 }
    )
  }
}

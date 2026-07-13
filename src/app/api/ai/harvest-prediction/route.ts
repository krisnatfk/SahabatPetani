import { NextRequest, NextResponse } from "next/server"
import OpenAI from "openai"

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const {
      cropType,
      cropVariety,
      landArea,
      landUnit,
      location,
      plantingDate,
      cropAge,
      soilType,
      irrigationSystem,
      seedAmount,
      fertilizer,
      wateringFrequency,
      plantCondition,
      pestHistory,
      notes,
    } = body

    if (!cropType || !landArea || !plantingDate) {
      return NextResponse.json(
        { error: "Jenis tanaman, luas lahan, dan tanggal tanam wajib diisi." },
        { status: 400 }
      )
    }

    const prompt = `Anda adalah ahli pertanian dengan pengalaman luas dalam prediksi hasil panen. Analisis data berikut dan berikan prediksi hasil panen yang akurat.

Data Tanaman:
- Jenis tanaman: ${cropType}
- Varietas: ${cropVariety || "tidak disebutkan"}
- Luas lahan: ${landArea} ${landUnit}
- Lokasi: ${location || "tidak disebutkan"}
- Tanggal tanam: ${plantingDate}
- Umur tanaman: ${cropAge || "tidak disebutkan"} hari
- Jenis tanah: ${soilType || "tidak disebutkan"}
- Sistem irigasi: ${irrigationSystem || "tidak disebutkan"}
- Jumlah bibit: ${seedAmount || "tidak disebutkan"}
- Pupuk yang digunakan: ${fertilizer || "tidak disebutkan"}
- Frekuensi penyiraman: ${wateringFrequency || "tidak disebutkan"}
- Kondisi tanaman: ${plantCondition || "baik"}
- Riwayat serangan hama: ${pestHistory || "tidak ada"}
- Catatan tambahan: ${notes || "tidak ada"}

Berikan respons dalam format JSON dengan struktur berikut:
{
  "estimated_harvest_date": "YYYY-MM-DD",
  "days_until_harvest": 45,
  "estimated_yield_total": "500",
  "estimated_yield_per_hectare": "5000",
  "yield_unit": "kg",
  "confidence_level": 85,
  "growth_stage": "vegetatif/generatif/pematangan",
  "supporting_factors": ["faktor positif 1", "faktor positif 2", ...],
  "risk_factors": ["faktor risiko 1", "faktor risiko 2", ...],
  "recommendations": ["rekomendasi 1", "rekomendasi 2", ...],
  "pre_harvest_schedule": [
    {"activity": "kegiatan", "timing": "kapan", "priority": "high/medium/low"},
    ...
  ],
  "weather_alerts": ["peringatan cuaca 1", "peringatan cuaca 2", ...],
  "yield_optimization_tips": ["tip 1", "tip 2", ...],
  "disclaimer": "Prediksi ini adalah estimasi berdasarkan data yang diberikan. Hasil aktual dapat berbeda."
}

Pastikan:
1. Estimated harvest date dihitung dari planting date + typical growth period untuk tanaman tersebut
2. Confidence level adalah angka 0-100 berdasarkan kelengkapan data
3. Yield estimation realistis untuk jenis tanaman dan luas lahan
4. Risk factors mencakup potensi masalah cuaca, hama, penyakit
5. Recommendations actionable dan spesifik
6. Pre-harvest schedule berisi minimal 3 aktivitas penting sebelum panen
7. Jika data tidak lengkap, turunkan confidence level dan sebutkan data apa yang kurang`

    const completion = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "system",
          content: "Anda adalah ahli pertanian dan agronomi yang berpengalaman dalam prediksi hasil panen.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.7,
      max_tokens: 2000,
    })

    const analysisResult = completion.choices[0].message.content

    if (!analysisResult) {
      return NextResponse.json(
        { error: "Failed to get prediction from AI." },
        { status: 500 }
      )
    }

    let parsedResult
    try {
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
          raw_response: analysisResult,
        },
        { status: 500 }
      )
    }

    if (!parsedResult.estimated_harvest_date || !parsedResult.estimated_yield_total) {
      return NextResponse.json(
        {
          error: "Invalid AI response format",
          raw_response: analysisResult,
        },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      prediction: parsedResult,
      prediction_id: crypto.randomUUID(),
    })
  } catch (error) {
    console.error("Harvest prediction error:", error)
    return NextResponse.json(
      {
        error: "An unexpected error occurred",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    )
  }
}

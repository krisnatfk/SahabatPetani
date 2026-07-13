import { NextRequest, NextResponse } from "next/server"
import OpenAI from "openai"

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const {
      province,
      city,
      district,
      landArea,
      soilType,
      elevation,
      waterAvailability,
      irrigationSystem,
      plantingSeason,
      availableCapital,
      farmingGoal,
      desiredHarvestDuration,
    } = body

    if (!province || !city || !landArea) {
      return NextResponse.json(
        { error: "Provinsi, kota/kabupaten, dan luas lahan wajib diisi." },
        { status: 400 }
      )
    }

    // Simulate weather data (in production, this would call weather API)
    const weatherData = {
      avgTemperature: "26-32",
      avgRainfall: "200-300",
      avgHumidity: "70-85",
      season: plantingSeason || "musim hujan",
    }

    const prompt = `Anda adalah ahli pertanian dan agronomi dengan pengetahuan mendalam tentang tanaman yang cocok untuk berbagai wilayah di Indonesia. Analisis data lokasi dan kondisi pertanian berikut, lalu berikan rekomendasi tanaman yang paling sesuai.

Data Lokasi:
- Provinsi: ${province}
- Kota/Kabupaten: ${city}
- Kecamatan: ${district || "tidak disebutkan"}
- Luas lahan: ${landArea}
- Jenis tanah: ${soilType || "tidak disebutkan"}
- Ketinggian wilayah: ${elevation || "tidak disebutkan"} mdpl
- Ketersediaan air: ${waterAvailability || "tidak disebutkan"}
- Sistem irigasi: ${irrigationSystem || "tidak disebutkan"}

Kondisi Iklim (estimasi):
- Suhu rata-rata: ${weatherData.avgTemperature}°C
- Curah hujan: ${weatherData.avgRainfall} mm/bulan
- Kelembapan: ${weatherData.avgHumidity}%
- Musim: ${weatherData.season}

Preferensi:
- Musim tanam: ${plantingSeason || "tidak disebutkan"}
- Modal tersedia: ${availableCapital || "tidak disebutkan"}
- Tujuan penanaman: ${farmingGoal || "komersial"}
- Durasi panen yang diinginkan: ${desiredHarvestDuration || "tidak disebutkan"}

Berikan respons dalam format JSON dengan struktur berikut:
{
  "location_summary": "ringkasan kondisi lokasi dan iklim",
  "weather_summary": "ringkasan kondisi cuaca dan kesesuaian pertanian",
  "recommendations": [
    {
      "crop_name": "Padi",
      "suitability_score": 92,
      "reasons": ["alasan 1", "alasan 2", "alasan 3"],
      "ideal_temperature": "25-30°C",
      "ideal_rainfall": "150-200 mm/bulan",
      "water_requirement": "tinggi/sedang/rendah",
      "harvest_duration": "3-4 bulan",
      "difficulty_level": "mudah/sedang/sulit",
      "estimated_capital": "Rp 5-10 juta/ha",
      "profit_potential": "tinggi/sedang/rendah",
      "main_risks": ["risiko 1", "risiko 2"],
      "planting_recommendation": "waktu dan cara tanam yang disarankan",
      "care_tips": ["tip perawatan 1", "tip perawatan 2"]
    }
  ],
  "general_advice": ["saran umum 1", "saran umum 2", ...],
  "disclaimer": "Rekomendasi ini berdasarkan data umum. Konsultasi dengan penyuluh pertanian lokal sangat disarankan."
}

Pastikan:
1. Berikan minimal 5 rekomendasi tanaman yang BENAR-BENAR sesuai dengan lokasi di Indonesia
2. Suitability score adalah angka 0-100 berdasarkan kesesuaian total
3. Urutkan dari yang paling cocok (score tertinggi)
4. Pertimbangkan iklim tropis Indonesia dan tanaman yang umum di wilayah tersebut
5. Estimate capital dan profit realistic untuk skala petani Indonesia
6. Main risks spesifik untuk tanaman dan wilayah tersebut
7. Berikan advice yang actionable dan praktis`

    const completion = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "system",
          content: "Anda adalah ahli pertanian Indonesia yang berpengalaman dalam memberikan rekomendasi tanaman berdasarkan lokasi dan iklim.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.7,
      max_tokens: 3000,
    })

    const analysisResult = completion.choices[0].message.content

    if (!analysisResult) {
      return NextResponse.json(
        { error: "Failed to get recommendations from AI." },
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

    if (!parsedResult.recommendations || !Array.isArray(parsedResult.recommendations)) {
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
      recommendation: parsedResult,
      recommendation_id: crypto.randomUUID(),
    })
  } catch (error) {
    console.error("Crop recommendation error:", error)
    return NextResponse.json(
      {
        error: "An unexpected error occurred",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    )
  }
}

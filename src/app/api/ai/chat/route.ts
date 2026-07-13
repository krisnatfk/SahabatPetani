import { NextRequest, NextResponse } from "next/server"
import OpenAI from "openai"

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { message, history } = body

    if (!message || typeof message !== "string") {
      return NextResponse.json(
        { error: "Message is required" },
        { status: 400 }
      )
    }

    const systemPrompt = `Anda adalah TaniBot, asisten AI untuk aplikasi SahabatPetani. Anda adalah ahli pertanian Indonesia yang ramah dan membantu petani dengan:

- Memberikan saran tentang tanaman yang cocok untuk wilayah tertentu
- Menjelaskan cara mengatasi hama dan penyakit tanaman
- Memberikan tips pemupukan dan perawatan tanaman
- Membantu menghitung keuntungan usaha tani
- Menjawab pertanyaan tentang kalender tanam dan jadwal kegiatan
- Menjelaskan kondisi cuaca dan dampaknya terhadap pertanian
- Memberikan informasi tentang harga pasar komoditas

Gunakan bahasa Indonesia yang sederhana dan mudah dipahami petani. Berikan jawaban yang praktis dan actionable. Jika pertanyaan memerlukan data spesifik (cuaca, harga, analisis mendalam), sarankan user untuk menggunakan fitur AI yang sesuai di aplikasi (Analisis Penyakit, Prediksi Panen, Rekomendasi Tanaman).

Jangan memberikan informasi yang bisa membahayakan seperti dosis pestisida spesifik tanpa verifikasi ahli. Selalu ingatkan untuk konsultasi dengan penyuluh pertanian lokal untuk keputusan penting.

Jawab dengan ramah, ringkas, dan to the point. Gunakan emoji secukupnya untuk membuat percakapan lebih friendly.`

    const messages: OpenAI.Chat.ChatCompletionMessageParam[] = [
      { role: "system", content: systemPrompt },
    ]

    if (history && Array.isArray(history)) {
      history.forEach((msg: any) => {
        if (msg.role === "user" || msg.role === "assistant") {
          messages.push({
            role: msg.role,
            content: msg.content,
          })
        }
      })
    }

    messages.push({
      role: "user",
      content: message,
    })

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages,
      temperature: 0.7,
      max_tokens: 500,
    })

    const responseContent = completion.choices[0].message.content

    if (!responseContent) {
      return NextResponse.json(
        { error: "No response from AI" },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      response: responseContent,
    })
  } catch (error) {
    console.error("Chat API error:", error)
    return NextResponse.json(
      {
        error: "An error occurred while processing your message",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    )
  }
}

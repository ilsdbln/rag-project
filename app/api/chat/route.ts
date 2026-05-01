import { NextRequest, NextResponse } from 'next/server'
import { searchSimilarChunks } from '@/lib/vectorStore'
import { askAI } from '@/lib/aiService'

export async function POST(req: NextRequest) {
    try {
        const { question, provider } = await req.json()

        if (!question) {
            return NextResponse.json(
                { error: 'Soru bulunamadı' },
                { status: 400 }
            )
        }

        // 1. En alakalı chunk'ları bul
        const similarChunks = await searchSimilarChunks(question)

        if (similarChunks.length === 0) {
            return NextResponse.json({
                answer: 'Dokümanlarda bu soruyla ilgili bilgi bulunamadı.',
            })
        }

        // 2. Chunk içeriklerini al
        const context = similarChunks.map((chunk) => chunk.content)

        // 3. AI'a sor
        const answer = await askAI(question, context, provider ?? 'openai')

        return NextResponse.json({ answer })

    } catch (error) {
        console.error('Chat hatası:', error)
        return NextResponse.json(
            { error: 'Cevap üretilirken hata oluştu' },
            { status: 500 }
        )
    }
}
import { NextRequest, NextResponse } from 'next/server'
import { parseFile } from '@/lib/parser'
import { chunkText } from '@/lib/chunker'
import { saveDocument, saveChunks } from '@/lib/vectorStore'

export async function POST(req: NextRequest) {
    try {
        const formData = await req.formData()
        const file = formData.get('file') as File

        if (!file) {
            return NextResponse.json(
                { error: 'Dosya bulunamadı' },
                { status: 400 }
            )
        }

        // File → Buffer
        const arrayBuffer = await file.arrayBuffer()
        const buffer = Buffer.from(arrayBuffer)

        // 1. Metni çıkar
        const text = await parseFile(buffer, file.type)

        // 2. Parçalara böl
        const chunks = chunkText(text)

        // 3. Dokümanı kaydet
        const documentId = await saveDocument(file.name)

        // 4. Chunk'ları ve embedding'leri kaydet
        await saveChunks(documentId, chunks)

        return NextResponse.json({
            success: true,
            documentId,
            chunkCount: chunks.length,
        })

    } catch (error) {
        console.error('Upload hatası:', error)
        return NextResponse.json(
            { error: 'Dosya işlenirken hata oluştu' },
            { status: 500 }
        )
    }
}
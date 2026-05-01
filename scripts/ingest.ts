import dotenv from 'dotenv'
dotenv.config({ path: '.env.local' })

import * as fs from 'fs'
import * as path from 'path'
import { parseFile } from '../lib/parser'
import { chunkText } from '../lib/chunker'
import { saveDocument, saveChunks } from '../lib/vectorStore'

async function ingest(filePath: string) {
    const absolutePath = path.resolve(filePath)
    const fileName = path.basename(absolutePath)
    const buffer = fs.readFileSync(absolutePath)
    const ext = path.extname(fileName).toLowerCase()

    const mimeType = ext === '.pdf'
        ? 'application/pdf'
        : 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'

    console.log(`📄 Dosya okunuyor: ${fileName}`)
    const text = await parseFile(buffer, mimeType)

    console.log(`✂️ Parçalara bölünüyor...`)
    const chunks = chunkText(text)

    console.log(`💾 Kaydediliyor... (${chunks.length} parça)`)
    const documentId = await saveDocument(fileName)
    await saveChunks(documentId, chunks)

    console.log(`✅ Tamamlandı! Document ID: ${documentId}`)
}

const filePath = process.argv[2]
if (!filePath) {
    console.error('Kullanım: npx tsx scripts/ingest.ts <dosya_yolu>')
    process.exit(1)
}

ingest(filePath)
import mammoth from 'mammoth'
import { extractText } from 'unpdf'

export async function parseFile(
    buffer: Buffer,
    mimeType: string
): Promise<string> {
    if (mimeType === 'application/pdf') {
        const uint8Array = new Uint8Array(buffer)
        const { text } = await extractText(uint8Array, { mergePages: true })
        return text
    }

    if (
        mimeType === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    ) {
        const result = await mammoth.extractRawText({ buffer })
        return result.value
    }

    throw new Error('Desteklenmeyen dosya türü. Sadece PDF ve DOCX kabul edilir.')
}
import { GoogleGenerativeAI } from '@google/generative-ai'

const gemini = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!)

export async function createEmbedding(text: string): Promise<number[]> {
    const model = gemini.getGenerativeModel({ model: 'gemini-embedding-001' })
    const result = await model.embedContent(text)
    return result.embedding.values
}
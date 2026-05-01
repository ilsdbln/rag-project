import OpenAI from 'openai'
import { GoogleGenerativeAI } from '@google/generative-ai'

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
})

const gemini = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!)

export async function askAI(
    question: string,
    context: string[],
    provider: 'openai' | 'gemini' = 'openai'
): Promise<string> {
    const contextText = context.join('\n\n---\n\n')

    const prompt = `
    Aşağıdaki doküman parçalarını kullanarak soruyu cevapla.
Eğer cevap dokümanlarda yoksa "Bu bilgi dokümanlarda bulunmuyor" de.

DOKÜMAN İÇERİĞİ:
${contextText}

SORU:
${question}
  `.trim()

    if (provider === 'openai') {
        const response = await openai.chat.completions.create({
            model: 'gpt-4o',
            messages: [{ role: 'user', content: prompt }],
        })
        return response.choices[0].message.content ?? ''
    }

    if (provider === 'gemini') {
        const model = gemini.getGenerativeModel({ model: 'gemini-2.5-flash' })
        const response = await model.generateContent(prompt)
        return response.response.text()
    }

    throw new Error('invalid provider')
}
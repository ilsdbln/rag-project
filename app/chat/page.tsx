'use client'

import { useState } from 'react'

interface Message {
    role: 'user' | 'assistant'
    content: string
}

export default function ChatPage() {
    const [messages, setMessages] = useState<Message[]>([])
    const [question, setQuestion] = useState('')
    const [provider, setProvider] = useState<'openai' | 'gemini'>('openai')
    const [loading, setLoading] = useState(false)

    async function handleSend() {
        if (!question.trim()) return

        const userMessage: Message = { role: 'user', content: question }
        setMessages((prev) => [...prev, userMessage])
        setQuestion('')
        setLoading(true)

        try {
            const res = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ question, provider }),
            })

            const data = await res.json()

            const assistantMessage: Message = {
                role: 'assistant',
                content: data.answer ?? data.error,
            }
            setMessages((prev) => [...prev, assistantMessage])
        } catch {
            setMessages((prev) => [
                ...prev,
                { role: 'assistant', content: 'Hata oluştu, tekrar dene.' },
            ])
        } finally {
            setLoading(false)
        }
    }

    return (
        <main className="min-h-screen flex flex-col p-8 max-w-2xl mx-auto">
            <h1 className="text-2xl font-bold mb-6">Soru Sor</h1>

            {/* Provider seçimi */}
            <div className="flex gap-4 mb-6">
                <button
                    onClick={() => setProvider('openai')}
                    className={`px-4 py-2 rounded-lg border transition ${provider === 'openai' ? 'bg-black text-white' : 'hover:bg-gray-100'
                        }`}
                >
                    GPT-4o
                </button>
                <button
                    onClick={() => setProvider('gemini')}
                    className={`px-4 py-2 rounded-lg border transition ${provider === 'gemini' ? 'bg-black text-white' : 'hover:bg-gray-100'
                        }`}
                >
                    Gemini
                </button>
            </div>

            {/* Mesajlar */}
            <div className="flex-1 flex flex-col gap-4 mb-6 min-h-[400px]">
                {messages.length === 0 && (
                    <p className="text-gray-400 text-center mt-20">
                        Henüz soru sorulmadı. Bir doküman yükledikten sonra soru sorabilirsin.
                    </p>
                )}
                {messages.map((msg, i) => (
                    <div
                        key={i}
                        className={`p-4 rounded-xl max-w-[80%] ${msg.role === 'user'
                                ? 'bg-black text-white self-end'
                                : 'bg-gray-100 text-black self-start'
                            }`}
                    >
                        {msg.content}
                    </div>
                ))}
                {loading && (
                    <div className="bg-gray-100 text-black p-4 rounded-xl self-start">
                        Düşünüyor...
                    </div>
                )}
            </div>

            {/* Input */}
            <div className="flex gap-3">
                <input
                    type="text"
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    placeholder="Sorunuzu yazın..."
                    className="flex-1 border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black"
                />
                <button
                    onClick={handleSend}
                    disabled={loading || !question.trim()}
                    className="bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition disabled:opacity-50"
                >
                    Gönder
                </button>
            </div>
        </main>
    )
}
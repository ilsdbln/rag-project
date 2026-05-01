'use client'

import { useState } from 'react'

export default function UploadPage() {
    const [file, setFile] = useState<File | null>(null)
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
    const [message, setMessage] = useState('')

    async function handleUpload() {
        if (!file) return

        setStatus('loading')
        setMessage('')

        try {
            const formData = new FormData()
            formData.append('file', file)

            const res = await fetch('/api/upload', {
                method: 'POST',
                body: formData,
            })

            const data = await res.json()

            if (!res.ok) throw new Error(data.error)

            setStatus('success')
            setMessage(`Başarılı! ${data.chunkCount} parça işlendi.`)
        } catch (error) {
            setStatus('error')
            setMessage('Hata oluştu, tekrar dene.')
        }
    }

    return (
        <main className="min-h-screen flex flex-col items-center justify-center gap-6 p-8">
            <h1 className="text-2xl font-bold">Doküman Yükle</h1>

            <div className="border-2 border-dashed border-gray-300 rounded-xl p-10 flex flex-col items-center gap-4 w-full max-w-md">
                <input
                    type="file"
                    accept=".pdf,.docx"
                    onChange={(e) => setFile(e.target.files?.[0] ?? null)}
                    className="text-sm"
                />
                {file && (
                    <p className="text-sm text-gray-500">{file.name}</p>
                )}
            </div>

            <button
                onClick={handleUpload}
                disabled={!file || status === 'loading'}
                className="bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition disabled:opacity-50"
            >
                {status === 'loading' ? 'Yükleniyor...' : 'Yükle'}
            </button>

            {message && (
                <p className={status === 'success' ? 'text-green-600' : 'text-red-600'}>
                    {message}
                </p>
            )}
        </main>
    )
}
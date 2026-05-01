import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-6 p-8">
      <h1 className="text-4xl font-bold">RAG Doküman Asistanı</h1>
      <p className="text-gray-500 text-center max-w-md">
        PDF veya Word dosyalarını yükle, yapay zeka ile soru sor.
      </p>

      <div className="flex gap-4">
        <Link
          href="/upload"
          className="bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition"
        >
          Doküman Yükle
        </Link>
        <Link
          href="/chat"
          className="border border-black px-6 py-3 rounded-lg hover:bg-gray-100 transition"
        >
          Soru Sor
        </Link>
      </div>
    </main>
  )
}
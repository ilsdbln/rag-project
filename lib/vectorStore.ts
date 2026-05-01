import { supabase } from './supabase'
import { createEmbedding } from './embeddings'

export async function saveDocument(name: string): Promise<string> {
    const { data, error } = await supabase
        .from('documents')
        .insert({ name })
        .select()
        .single()

    if (error) throw new Error(error.message)
    return data.id
}

export async function saveChunks(
    documentId: string,
    chunks: string[]
): Promise<void> {
    for (const chunk of chunks) {
        const embedding = await createEmbedding(chunk)

        const { error } = await supabase.from('chunks').insert({
            document_id: documentId,
            content: chunk,
            embedding,
        })

        if (error) throw new Error(error.message)
    }
}

export async function searchSimilarChunks(
    query: string,
    matchCount: number = 5
): Promise<{ content: string; similarity: number }[]> {
    const queryEmbedding = await createEmbedding(query)

    const { data, error } = await supabase.rpc('match_chunks', {
        query_embedding: queryEmbedding,
        match_count: matchCount,
    })

    if (error) throw new Error(error.message)
    return data
}
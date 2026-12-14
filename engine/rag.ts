import ollama from 'ollama'
import fs from 'node:fs'

type Chunk = { id: number; file: string; text: string; embedding: number[] }
const index: Chunk[] = JSON.parse(fs.readFileSync('index.json', 'utf8'))

function cosine(a: number[], b: number[]) {
  let dot = 0, na = 0, nb = 0
  for (let i = 0; i < a.length; i++) { dot += a[i] * b[i]; na += a[i] * a[i]; nb += b[i] * b[i] }
  return dot / (Math.sqrt(na) * Math.sqrt(nb))
}

export async function retrieve(question: string, k = 5) {
  const { embeddings } = await ollama.embed({ model: 'nomic-embed-text', input: question })
  return index
    .map(c => ({ ...c, score: cosine(embeddings[0], c.embedding) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, k)
}

export function buildPrompt(question: string, sources: Chunk[]) {
  const context = sources.map((s, i) => `[${i + 1}] (from ${s.file})\n${s.text}`).join('\n\n')
  return `Answer the question using ONLY the sources below.
Cite sources like [1], [2]. If the answer is not in the sources, say "I don't know."

SOURCES:
${context}

QUESTION: ${question}`
}
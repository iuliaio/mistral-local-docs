import ollama from 'ollama'
import fs from 'node:fs'
import path from 'node:path'

const DOCS_DIR = './docs'
const CHUNK_SIZE = 800   // characters
const OVERLAP = 100      // characters shared between neighbouring chunks

function chunk(text: string) {
  const chunks: string[] = []
  for (let start = 0; start < text.length; start += CHUNK_SIZE - OVERLAP) {
    chunks.push(text.slice(start, start + CHUNK_SIZE))
  }
  return chunks
}

const index: { id: number; file: string; text: string; embedding: number[] }[] = []

const files = (fs.readdirSync(DOCS_DIR, { recursive: true }) as string[])
  .filter(f => f.endsWith('.md'))

console.log(`Found ${files.length} markdown files`)

for (const file of files) {
  const text = fs.readFileSync(path.join(DOCS_DIR, file), 'utf8')
  if (!text.trim()) continue // skip empty files
  const pieces = chunk(text)
  const { embeddings } = await ollama.embed({ model: 'nomic-embed-text', input: pieces })
  pieces.forEach((p, i) => index.push({ id: index.length, file, text: p, embedding: embeddings[i] }))
  console.log(`${file}: ${pieces.length} chunks`)
}

fs.writeFileSync('index.json', JSON.stringify(index))
console.log(`Saved ${index.length} chunks to index.json`)
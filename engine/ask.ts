import ollama from 'ollama'
import { retrieve, buildPrompt } from './rag.ts'

const question = process.argv.slice(2).join(' ')
const sources = await retrieve(question)

console.log('--- Retrieved chunks ---')
sources.forEach((s, i) => console.log(`[${i + 1}] ${s.file} (score ${s.score.toFixed(3)})`))

const stream = await ollama.chat({
  model: 'mistral',
  messages: [{ role: 'user', content: buildPrompt(question, sources) }],
  stream: true,
  options: { num_ctx: 8192 }, // ⚠️ see note below
})
console.log('\n--- Answer ---')
for await (const part of stream) process.stdout.write(part.message.content)
console.log()


// About num_ctx: Ollama's default context window is small. Without this setting, 
// your sources get silently cut off and answers get worse with no error message. 
// This is the most common beginner trap.
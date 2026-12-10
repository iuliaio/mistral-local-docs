import ollama from 'ollama'

const stream = await ollama.chat({
  model: 'mistral',
  messages: [{ role: 'user', content: 'Write a haiku about Paris.' }],
  stream: true,
})

for await (const part of stream) {
  process.stdout.write(part.message.content)
}
console.log()
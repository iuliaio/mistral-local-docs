import ollama from 'ollama'

const res = await ollama.chat({
  model: 'mistral',
  messages: [
    { role: 'system', content: 'You are a concise assistant. Answer in 3 sentences max.' },
    { role: 'user', content: 'Explain what an embedding is to a frontend engineer.' },
  ],
})

console.log(res.message.content)
console.log('tokens/sec:', res.eval_count / (res.eval_duration / 1e9))
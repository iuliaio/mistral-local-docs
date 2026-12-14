import ollama from 'ollama'

const res = await ollama.chat({
  model: 'mistral',
  messages: [
    { role: 'system', content: 'You are a concise assistant. Answer in 3 sentences max.' },
    { role: 'user', content: 'How do I loop through an array in JavaScript?' },
  ],
})

console.log(res.message.content)
console.log('tokens/sec:', res.eval_count / (res.eval_duration / 1e9))
import ollama from 'ollama'

const sentences = [
//   'I love this movie.',
//   'I despise this movie so much.',
//   'The shamrock is a symbol of Ireland.',
//   'I love rock music.',
//   'Bear with me.',
//   'I love rock climbing.',
//   'Ben saw a bear in the woods.',
//   'I love rock music.',
'I want to delete my account.',
'Remove subscription from this profile.',
'Get rid of this user.',
'Cancel from the app.',
'A tablespoon of olive oil.',
'Three books and a postcard.'
]

const { embeddings } = await ollama.embed({ model: 'nomic-embed-text', input: sentences })

console.log('Embeddings:', embeddings)

function cosine(a: number[], b: number[]) {
  let dot = 0, na = 0, nb = 0
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i]; na += a[i] * a[i]; nb += b[i] * b[i]
  }
  return dot / (Math.sqrt(na) * Math.sqrt(nb))
}

// console.log('Vector length:', embeddings[0].length)
// for (let i = 0; i < sentences.length; i++) {
//   for (let j = i + 1; j < sentences.length; j++) {
//     console.log(cosine(embeddings[i], embeddings[j]).toFixed(3), '|', sentences[i], '<->', sentences[j])
//   }
// }
## Benchmark 1 – mistral (2026-12-07)

- eval rate: 26.33 tokens/s
- prompt eval rate: 18.80 tokens/s
- prompt: "Are you active?"

## Offline test (2026-12-07)

- Wi-Fi off: mistral still answered → runs fully locally ✅
- eval rate: 25.78 and 25.72 tokens/s (same as online)
- Note: model wrongly claimed it needs internet and invented a name ("Dale-7 / Babbage") → hallucination

## Speed measure test hello.ts (2026-12-09)

- tokens/sec: 25.35548667927459

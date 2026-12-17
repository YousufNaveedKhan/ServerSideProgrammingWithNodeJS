# Lecture 18 — Assignment: Prompt Security & Validation

## Task 1

`prepareInput()` ko test karne ke liye teen messages dein:

1. Email aur phone number wala message
2. 600 se zyada characters wala message
3. Prompt-injection wala message

Har input ka output print karke dekhein ke private data aur length kaise control hue.

## Task 2

`parseAndValidateInput()` ke liye ye jawab test karein:

- Valid JSON
- Markdown fence ke andar JSON
- Plain text
- Na-manzoor category
- Confidence string
- Khali summary

Har result ke liye `ok` aur `error` check karein.

## Task 3

`SAFE_DEFAULT` ki category aur summary class notes ke mutabiq rakhein. Explain karein ke is default ko error ke bajaye kyun use kiya gaya.

## Task 4

Ek aur injection example banayein aur batayein ke woh user message ke andar data kyun samjha jana chahiye, instruction kyun nahi.

## Task 5

Chhote jawab likhein:

1. Prompt injection se 100% kaise bach sakte hain?
2. Confidence ko score ki tarah bharosa karna kyun theek nahi?
3. AI ki response validation backend mein kyun zaroori hai?

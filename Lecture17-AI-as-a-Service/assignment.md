# Lecture 17 — Assignment: AI as a Service

## Task 1 — Prompt badlein (practice mode)

`01-ai-rest-call.js` ki copy bana kar `prompt` ko `"Give me 3 short tips to learn Node.js."` karein aur API key ke baghair practice mode mein chalayen. Output mein `Body` wali line mein naya prompt dikhna chahiye. Screenshot submit karein.

## Task 2 — Request builder function

`buildRequest(prompt, model, apiKey)` function likhein jo ek object return kare:

```js
{
  url: "https://generativelanguage.googleapis.com/v1beta/models/<model>:generateContent",
  headers: { "Content-Type": "application/json", "x-goog-api-key": "<apiKey>" },
  body: { contents: [{ parts: [{ text: "<prompt>" }] }] }
}
```

`buildRequest("Hello", "my-model", "SECRET")` ka result `console.log` karein. **Dhyan:** key console par print karne ka matlab sirf test hai; asli code mein key kabhi log mein na likhein.

## Task 3 — Reply se text nikalna

Function `extractText(data)` likhein jo Gemini jaisa object (`{ candidates: [{ content: { parts: [{ text: "..." }] } }] }`) le kar sirf text return kare. Agar object ka shakal alag ho (jaise `{}`) tou crash na ho, balke `"(no reply)"` return kare. Optional chaining (`?.`) use karein.

```js
extractText({ candidates: [{ content: { parts: [{ text: "Hi!" }] } }] }) // "Hi!"
extractText({})                                                          // "(no reply)"
```

## Task 4 — Providers ka muqabla

Teen AIaaS providers chunein (jaise Google Gemini, OpenAI, Anthropic) aur **unki official documentation** se is table ko bharein (har cheez ke sath docs ka link):

| Criteria | Provider 1 | Provider 2 | Provider 3 |
|---|---|---|---|
| Free tier / pricing | | | |
| Rate limits | | | |
| Node.js SDK ka package naam | | | |
| Data policy (training mein use?) | | | |

Aakhir mein 3-4 lines likhein: apne project ke liye kaun sa provider chunenge aur kyun.

## Task 5 — Chhote jawab

1. AI API ko browser se seedha call karna khatarnak kyun hai?
2. REST aur SDK mein se kab kaun sa behtar hai?

## Optional

Agar aap ke paas API key hai tou real mode mein chala kar output ka screenshot dein (**key screenshot mein nazar na aaye**).

# Lecture 17 — AI as a Service: REST & SDK

## Is Lecture Mein Kya Seekhenge

1. AI as a Service (AIaaS) backend se AI model ko API ke zariye use karna
2. REST request aur Google Gemini SDK ka buniyadi farq
3. API key ko browser aur source code se bachana
4. AI requests ke common status/error cases
5. Provider compare karte waqt cost, limits, privacy aur SDK dekhna

## 1. AIaaS Kya Hai?

AI as a Service ka matlab model ko khud train ya host kiye baghair provider ki API use karna hai.

Architecture:

```text
Browser/App -> Hamara Node.js Backend -> AI Provider API
                API key yahan rakhein
```

API key browser/mobile app mein nahi rakhi jati. Backend usay environment variable se parhta hai.

## 2. API Key Aur `.env`

Lecture 17 mein `.env.example` ki copy bana kar `.env` banayein:

```env
GEMINI_API_KEY=your-key-here
AI_MODEL=gemini-3.5-flash-lite
```

Code ko key ke zariye chalaane ke liye:

```bash
node --env-file=.env 01-ai-rest-call.js
node --env-file=.env 02-ai-sdk-call.js
```

Key GitHub par aur screenshots mein mat dikhayein.

## 3. REST with `fetch`

`01-ai-rest-call.js` ek normal HTTP request banata hai:

- URL: Gemini model endpoint
- Headers: JSON content type aur API key
- Body: `prompt` aur Gemini request shape
- Response: candidates ke andar AI text

```js
const response = await fetch(url, {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "x-goog-api-key": apiKey
  },
  body: JSON.stringify(body)
});
```

Practice mode mein key na ho to code internet par request nahi bhejta aur request ka structure print karta hai.

```bash
node 01-ai-rest-call.js
```

## 4. SDK with `@google/genai`

SDK REST request ke un details ko package ke zariye chhota karta hai:

```js
const { GoogleGenAI } = require("@google/genai");
const ai = new GoogleGenAI({ apiKey });
const response = await ai.models.generateContent({
  model,
  contents: prompt
});
console.log(response.text);
```

Pehli dafa package install karein:

```bash
npm install
```

Practice mode:

```bash
node 02-ai-sdk-call.js
```

Key ke baghair SDK execute nahi hota aur setup/call ka khulasa dikhata hai.

## 5. REST vs SDK

| REST | SDK |
|---|---|
| Zyada control aur kam dependencies | Kam code aur provider helpers |
| HTTP status aur JSON khud parse karna | SDK exceptions aur objects |
| Doran-doosre providers ke liye request shape alag | Har provider ki apni SDK |
| Har API se samajh aata hai | Aam projects mein integration aasan |

## 6. Providers Compare Karna

Provider select karte waqt:

- Free tier aur pricing
- Requests/per-minute limits
- Node.js SDK aur documentation
- Data retention aur training policy
- Response quality aur speed
- Region/payment availability

API ki prices aur model names waqt ke sath badalte hain, is liye assignment mein official docs se current data verify karein.

## 7. Common Errors

| Status | Matlab |
|---|---|
| 400 | Request ya key se buniyadi masla |
| 401 / 403 | Key ghalat ya ijazat nahi |
| 404 | Model ya endpoint ghalat/purana |
| 429 | Rate limit exceed |
| 5xx | Provider ka server masla |

## Common Questions / Confusions

**Q1. Practice mode mein asal AI jawab milta hai?**
Nahi. Yeh sirf request aur example output dikhata hai.

**Q2. REST aur SDK mein se kaunsa use karein?**
REST pehle seekhein taake HTTP samajh aaye; projects mein SDK aam taur par aasan hoti hai.

**Q3. AI jawab ko hamesha sach maan sakte hain?**
Nahi. Jawab probabilistic aur kabhi ghalat ho sakta hai; agle lecture mein validation seekhenge.

**Q4. Browser se direct AI API call kyun nahi?**
API key browser mein dekhi ja sakti hai aur misuse hone par kharch aur abuse ka khatra hota hai.

## Quick Recap

- AIaaS provider ki model API use karta hai
- REST request = URL + headers + JSON body
- SDK same HTTP work ko helper objects ke zariye karta hai
- API key backend `.env` mein rakhi jati hai
- Pricing, limits aur privacy provider docs se verify ki jati hain

**Assignment:** [`assignment.md`](assignment.md)

# Lecture 17 — AI as a Service (AIaaS): REST & SDK

> Tested on **Node.js v22.21.0**, **@google/genai 2.31.0** (Windows).
>
> **Honest note:** is lecture ke code ko maine asli Google service par test **nahi** kiya (mere paas API key nahi thi). Practice mode asli tarah chala hai; asli-mode ka code ek local **fake server** par test hua jo Gemini jaisa jawab deta hai (request ka shakal, key header, jawab parhna, 404 error handling sab check hua), aur SDK ki API shape package ke andar se verify ki. Asli key ke sath class mein ek dafa khud chala kar dekh lein.

## Is Lecture Mein Kya Seekhenge

1. Web backend mein AI kyun aur kahan use hota hai
2. AIaaS kya hai, faide aur khatre
3. AIaaS providers ko compare karne ke criteria
4. AI API se **REST** (`fetch`) ke zariye connect karna
5. AI API se **SDK** ke zariye connect karna
6. API key ki hifazat

**Pichle lectures se link:** Lecture 11 mein REST API banayi thi — ab hum kisi **doosre ki** REST API (AI service) ko call karenge. Lecture 13 ka `async/await` aur Lecture 07 ka "key `.env` mein rakho" yahan seedha kaam aayenge.

---

## 1. Web Backend Mein AI

AI ab alag cheez nahi, backend ka ek aur "service" hai. Aam use cases:

| Use case | Misal |
|---|---|
| Chatbot / support | Customer sawal ka jawab |
| Summarization | Lambay article/document ka khulasa |
| Classification | Support ticket ko category dena |
| Text extraction | Invoice se naam/amount nikalna |
| Recommendations / search | "Aap ko yeh course pasand aa sakta hai" |
| Content generation | Product description, email draft |

### Architecture

```
Browser / App ──► Hamara Backend (Node.js) ──► AI Service (Gemini, OpenAI, Claude ...)
 (key nahi)        (API key yahan, .env mein)        (jawab: text/JSON)
```

**Zaroori:** browser/mobile app se AI service ko seedha call **nahi** karte, warna API key sab ko nazar aa jati hai. Hamesha backend ke zariye.

## 2. AIaaS Kya Hai?

**AI as a Service** = AI models ko khud train/host kiye baghair, kisi company ki API ke zariye use karna. Misal: bijli — aap khud power plant nahi lagate, connection le kar istemal karte hain.

| Faide | Khatre / nuqsan |
|---|---|
| Foran shuru (na GPU, na training) | **Cost** — istemal par paisa (ya free tier ki hudood) |
| Models khud update hote rehte hain | **Privacy** — hamara data kisi doosri company ko jata hai |
| Scalable | **Rate limits / outages** — service band ya slow ho sakti hai |
| Aasan integration (REST/SDK) | **Vendor lock-in** — kisi ek provider par nirbhar ho jana |
| | **Jawab ka pakka na hona** — AI ghalat ya mukhtalif jawab de sakta hai (Lecture 18) |

## 3. Providers Compare Karne Ke Criteria

Mashhoor providers mein OpenAI, Google (Gemini), Anthropic (Claude) aur kai aur shamil hain. **Sab REST API aur Node.js SDK dete hain.** Compare karte waqt in cheezon ko dekhein:

| Criteria | Sawal |
|---|---|
| **Cost** | Free tier hai? Paid mein kitna per request/token? |
| **Limits** | Requests per minute / din ki hudood? |
| **Quality / speed** | Hamare kaam (zubaan, JSON output, lambay text) ke liye behtareen kaun sa model? |
| **SDK aur docs** | Node.js SDK, examples, community kitni achhi hai? |
| **Privacy / data policy** | Hamara data model training mein use hota hai? Data kahan store hota hai? |
| **Features** | Images, audio, structured output, tool use? |
| **Availability** | Hamare mulk/region mein chalta hai? Payment method? |

> **Kyun yahan prices/model names nahi likhe?** Yeh mahine ke hisab se badalte hain. Assignment mein aap officially docs se khud compare karenge.

Is lecture mein **Google Gemini** use ho raha hai kyunke uska free tier seekhne ke liye aasan hai (limits badalti rehti hain). Code ka dhancha baqi providers ke liye bhi same hai: key header, JSON body, JSON jawab.

## 4. REST Se Connect Karna

Har AI request mein 4 cheezein hoti hain:

1. **URL** — provider ka endpoint (model ke naam ke sath)
2. **Headers** — `Content-Type: application/json` aur API key
3. **Body** — hamara prompt JSON mein
4. **Response** — JSON, jisme AI ka text kisi khaas jagah hota hai (Gemini mein `candidates[0].content.parts[0].text`)

```js
const response = await fetch(url, {
  method: "POST",
  headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
  body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] }),
});
const data = await response.json();
```

### Aam Errors

| Status | Matlab | Kya karein |
|---|---|---|
| 400 | Request ka shakal ghalat | Body/prompt check karein |
| 401 / 403 | Key ghalat ya ijazat nahi | Key check karein |
| 404 | Model ka naam ghalat/purana | Docs mein current model dekhein |
| 429 | Bohat zyada requests | Thora ruk kar dobara, ya limit lagayein |
| 5xx | Provider ka masla | Baad mein dobara try karein |

## 5. SDK Se Connect Karna

**SDK** = provider ka official package (`@google/genai`) jo upar wala sab kaam hamare liye kar deta hai.

```js
const { GoogleGenAI } = require("@google/genai");
const ai = new GoogleGenAI({ apiKey });
const response = await ai.models.generateContent({ model, contents: prompt });
console.log(response.text);
```

| | REST (`fetch`) | SDK |
|---|---|---|
| Code | Zyada (URL, headers, parsing) | Kam, saaf |
| Install | Kuch nahi | `npm install` |
| Control | Poora | SDK ke andar |
| Errors | Hum status check karte hain | SDK exception phenkta hai |
| Provider badalna | Request ka shakal khud badalna | Nayi SDK seekhni parti hai |

REST seekhna isliye zaroori hai ke SDK ke andar yehi ho raha hota hai, aur SDK na ho tou REST hamesha kaam karta hai.

## 6. API Key Ki Hifazat

- Key **kabhi code mein na likhein**, `.env` mein rakhein (Lecture 07). `.env` GitHub par **upload nahi** hoti.
- Key sirf **backend** par, frontend/browser mein kabhi nahi.
- Key leak ho jaye tou foran provider ki website par delete/regenerate karein.
- Agle lecture mein: rate limit, input limit, aur privacy.

---

## 7. Practical

Pehle ek dafa (SDK ke liye):

```bash
npm install
```

### `01-ai-rest-call.js` aur `02-ai-sdk-call.js` — Practice Mode (koi key nahi)

```bash
node 01-ai-rest-call.js
node 02-ai-sdk-call.js
```

REST ka output:

```
PRACTICE MODE - nothing is sent. The request would be:

POST https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent
Headers: {
  'Content-Type': 'application/json',
  'x-goog-api-key': '<your key, hidden>'
}
Body   : {"contents":[{"parts":[{"text":"Explain what an API is in two simple sentences."}]}]}

A real reply looks like this and the text is inside candidates[0].content.parts[0].text:
{"candidates":[{"content":{"parts":[{"text":"An API is a set of rules..."}]}}]}
```

SDK ka output: wohi request ka khulasa teen lines mein (`new GoogleGenAI`, `generateContent`, `response.text`).

### Real Mode (apni key ke sath)

1. Google AI Studio se API key banayen
2. Is folder mein `.env` file banayen:
   ```
   GEMINI_API_KEY=your-key-here
   ```
3. Chalayen:
   ```bash
   node --env-file=.env 01-ai-rest-call.js
   node --env-file=.env 02-ai-sdk-call.js
   ```
4. Output: `AI says: ...` (AI ka jawab har dafa thora mukhtalif hoga)

### Errors Jo Aap Dekhenge

| Masla | Message |
|---|---|
| Model ka naam purana/ghalat | `API error 404: models/... is not found` — `.env` mein `AI_MODEL=<naya naam>` likhein (docs dekhein) |
| Key ghalat | `API error 400/403: ...` |
| Internet band | `Network error: fetch failed` |

> **Dhyan:** AI models ke naam aur free tier ki shartein badalti rehti hain. Agar default model naam kaam na kare tou provider ki documentation se current model naam le kar `AI_MODEL` mein likhein.

## Common Questions / Confusions

**Q1. Key leak ho gayi (GitHub par chali gayi) tou?**
Foran provider ke dashboard se delete karke nayi banayen. GitHub se file hatana kaafi nahi, history mein reh jati hai.

**Q2. AI ka jawab har dafa alag kyun aata hai?**
Language models probabilistic hote hain. Isliye jawab ko validate karna zaroori hai (Lecture 18).

**Q3. REST aur SDK mein se kaunsa?**
Asli projects mein aam taur par SDK. Seekhne ke liye REST, taake andar ka kaam samajh aaye.

**Q4. Kya AI service mein hamara data safe hai?**
Provider ki policy par depend karta hai. Hassas data (passwords, CNIC, medical) kabhi na bhejein (Lecture 18).

**Q5. Frontend se seedha AI call kyun nahi?**
Key browser mein nazar aati hai (DevTools se koi bhi nikal sakta hai).

## Quick Recap

- AIaaS = AI ko API ke zariye use karna (khud train/host nahi)
- Faide: foran shuru, scalable. Khatre: cost, privacy, limits, vendor lock-in, ghalat jawab
- Providers compare: cost, limits, quality, SDK, privacy, features, availability
- REST: URL + headers (key) + JSON body → JSON jawab; SDK usay chhota kar deta hai
- Key sirf backend par, `.env` mein, code/GitHub mein kabhi nahi

**Assignment:** [`assignment.md`](assignment.md)

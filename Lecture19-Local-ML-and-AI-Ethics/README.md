# Lecture 19 — Machine Learning Libraries (TensorFlow.js, Brain.js, ML.js), AI Ethics & Privacy

> Tested on **Node.js v22.21.0**, **ml-knn 3.0.0**, **ml-regression-simple-linear 3.0.1** (Windows). Internet ya API key ki zaroorat nahi.

## Is Lecture Mein Kya Seekhenge

1. Machine learning (ML) kya hai — chhoti si tasveer
2. JavaScript ki ML libraries: TensorFlow.js, Brain.js, ML.js
3. AIaaS vs apna (local) ML — kab kaun sa
4. Demo: regression aur kNN se **recommendation**
5. AI ethics aur privacy

**Pichle lectures se link:** Lecture 17-18 mein AI ko ek service ki tarah use kiya (data bhej kar). Aaj dekhte hain ke chhote kaam ke liye ML **apne hi server par** bhi chal sakta hai. Aur AI recommendations (jo final project mein aayengi) ka asli dhancha samajhte hain.

---

## 1. ML Kya Hai?

Normal programming mein hum **qaide (rules)** likhte hain: `if marks >= 80 → grade A`.

**Machine Learning** mein hum **data** dete hain, aur computer khud **pattern** seekhta hai.

```
Normal:  Data + Rules  ───► Jawab
ML:      Data + Jawab  ───► Rules (model)     [training]
         Naya data + Model ─► Jawab           [prediction]
```

Misal: "study hours → marks" ke purane records dekh kar naye student ke marks ka andaza.

ML ki do aam qismein jo hum dekhenge:

| Qism | Matlab | Aaj ka demo |
|---|---|---|
| **Regression** | Ek **number** predict karna | Study hours se marks |
| **Classification** | Ek **category** predict karna | Interests se course |

## 2. JavaScript Ki ML Libraries

| Library | Kya hai | Kab use karein | Dhyan |
|---|---|---|---|
| **TensorFlow.js** | Google ka bara ML/deep learning framework; browser aur Node.js dono mein | Images, text, bare neural networks, pehle se trained models | Bhaari; Node.js mein tez version (`tfjs-node`) native components mangta hai, install mein masle aa sakte hain |
| **Brain.js** | Aasan neural networks | Chhote classification/pattern kaam, seekhne ke liye | Iska latest version beta hai aur bohat saari dependencies leta hai (hum ne test kiya: ~130 packages, security warnings). Isliye demo mein istemal nahi kiya |
| **ML.js** | Classical ML algorithms ka majmua (regression, kNN, clustering...) alag chhote packages mein | Chhote/darmiyane dataset, seedhe algorithms | Halka, install aasan (humare demo ke packages ~300 KB) |

Is lecture ka demo **ML.js** packages se hai. Teeno libraries ka concept wohi hai: data do → train karo → predict karo.

## 3. AIaaS vs Local ML

| | AIaaS (Lecture 17) | Local ML (aaj) |
|---|---|---|
| Data kahan jata hai | Provider ko | Hamare server par hi rehta hai |
| Cost | Per-use / limits | Server ki compute (chhote model mein na ke barabar) |
| Internet | Zaroori | Zaroori nahi |
| Kaam | Bare language/vision tasks | Chhote, khaas kaam apne data par |
| Mehnat | Prompt likhna | Data jama karna, model chunna, test karna |
| Accuracy ka control | Kam | Zyada (hamara data, hamara model) |

Dono ko milaya bhi jata hai: classification/recommendation local, lambay text ka khulasa AIaaS se.

## 4. Practical — `01-ml-demo.js`

Pehle ek dafa:

```bash
npm install
```

Phir:

```bash
node 01-ml-demo.js
```

Expected output:

```
PART 1 - Predict marks from study hours
Learned line: marks = 6.69 x hours + 31.39
Predicted marks for 6.5 hours : 74.9
Predicted marks for 10 hours  : 98.3 <- careful: we only trained on 1 to 8 hours

PART 2 - Recommend a course (k-Nearest Neighbours)
Ali (web 8, data 3, design 3) -> Web Development
Sara (web 2, data 9, design 3) -> Data Science
Hina (web 3, data 4, design 8) -> UI/UX Design

Idea: 'students similar to you enjoyed this course'. No rules were written by hand - the pattern came from data.
```

### Part 1 — Linear Regression

`new SimpleLinearRegression(hours, marks)` data mein sab se behtareen seedhi line dhoondhta hai: `marks = 6.69 × hours + 31.39`. Matlab har extra ghante par taqreeban 6.7 marks barhte hain. Phir `predict(6.5)` naye ghante ke liye marks batata hai.

**Ehtiyat:** 10 ghante ka andaza humne sirf 1-8 ghante ke data se lagaya hai. Training range se bahar ke predictions bharosa mand nahi hote (aur marks 100 se zyada bhi aa sakte hain).

### Part 2 — kNN Recommendation

**kNN (k-Nearest Neighbours):** naye student ko dekho, training data mein sab se milte-julte `k` (yahan 3) students dhoondho, aur jo course unhein pasand aaya woh recommend karo.

```
Ali ke interests: web 8, data 3, design 3  →  sab se qareeb 3 students sab "Web Development" walay  →  recommend: Web Development
```

Yehi **"aap jaise students ko yeh pasand aaya"** wali recommendation hai jo Netflix, YouTube aur online shops ki buniyad hai (asli systems bohat bare data aur zyada tareeqon se).

## 5. AI Ethics Aur Privacy

AI taqatwar hai, lekin ghalat istemal se logon ko nuqsan pohancha sakti hai. Yeh sawal har project mein khud se poochhein:

| Masla | Matlab | Misal |
|---|---|---|
| **Bias (tarafdari)** | Data mein pehle se tarafdari ho tou model bhi wohi seekhta hai | Purani hiring data se model sirf ek tarah ke logon ko chun leta hai |
| **Privacy aur consent** | Logon ka data unki ijazat se aur kam az kam istemal karo | Student ke records bina bataye AI service ko bhejna |
| **Transparency** | User ko pata ho ke AI use ho raha hai aur kyun | "Yeh recommendation AI ne di hai" likhna |
| **Accountability** | Ghalti ki zimmedari insaan/company ki hai, AI ki nahi | AI ne galat marks predict kiye aur student ko fail kar diya |
| **Accuracy aur hallucination** | AI confident ho kar ghalat bol sakta hai | Ghalat qanooni/medical mashwara |
| **Security** | Prompt injection, key leak (Lecture 18) | |
| **Insaan ki nigrani** | Ahem faislon (admission, naukri, qarz) mein akela AI nahi | AI sirf mashwara de, aakhri faisla insaan |
| **Copyright** | Training data aur AI ke banaye content ke haqooq | Kisi ka content bina ijazat |

**Rule of thumb:** agar AI ki ghalti kisi ki zindagi/paisa/izzat par asar daal sakti hai, tou insaan ko loop mein rakhein, aur user ko batayen.

**Pakistan mein privacy:** CNIC, phone, address jaisa data hassas hai. Kam se kam data jama karein, hifazat se rakhein, aur AI service ko bhejne se pehle chhupayen (Lecture 18).

## Common Questions / Confusions

**Q1. ML aur AI mein farq?**
AI bara shobah hai (machines se smart kaam). ML AI ka hissa hai jo data se seekhta hai. Language models (ChatGPT, Gemini) ML ke bare models hain.

**Q2. Model "train" hona kya hota hai?**
Data par parameters (jaise line ki slope) is tarah adjust karna ke predictions asli jawab ke qareeb aayen.

**Q3. Kam data se kya hota hai?**
Model ghalat pattern seekh sakta hai. Humare demo mein 9 students sirf namoona hai; asli system ko hazaron records chahiye.

**Q4. kNN mein `k` kya hai?**
Kitne qareebi padosi dekhne hain. Bohat chhota → shor (noise) se mutassir, bohat bara → farq dhundla.

**Q5. Local ML ya AIaaS — kaun sa chunun?**
Chhota, khaas kaam apne data par → local. Lambi zubaan/images/general sawal → AIaaS. Hassas data → local ya provider ki policy bohat dhyan se.

## Quick Recap

- ML = data se pattern seekhna; regression (number), classification (category)
- Libraries: TensorFlow.js (bara), Brain.js (aasan neural nets, beta), ML.js (classical algorithms, halka)
- AIaaS: data bahar jata hai, bare tasks; Local ML: data andar, chhote khaas tasks
- kNN recommendation = "aap jaise users ko yeh pasand aaya"
- Training range se bahar ke predictions par bharosa nahi
- Ethics: bias, privacy/consent, transparency, accountability, insaan ki nigrani

**Assignment:** [`assignment.md`](assignment.md)

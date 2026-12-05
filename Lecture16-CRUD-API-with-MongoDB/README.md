# Lecture 16 — Building a CRUD API with Express & MongoDB

> Tested on **Node.js v22.21.0**, **express 5.3.0**, **mongodb driver 7.7.0**, **MongoDB 6.0** (Windows).

## Is Lecture Mein Kya Seekhenge

1. Express + MongoDB ko jorna (architecture)
2. Data database mein save karne wali REST API
3. `ObjectId` aur invalid id ko handle karna
4. Pehle database se connect, phir server start
5. Errors ko sahi status code ke sath handle karna

**Pichle lectures se link:** Lecture 11 mein humne Students ki REST API banayi thi lekin data memory mein tha — restart par ghayab. Lecture 15 mein MongoDB CRUD seekha. Aaj dono ko jorte hain: **wohi API, ab data hamesha ke liye database mein.**

---

## 1. Architecture

```
Client (Postman / browser / app)
        │  HTTP request (JSON)
        ▼
   Express routes   ── validate ──►  MongoDB driver ──►  MongoDB (nodejs_course.api_students)
        ▲                                                      │
        └────────── HTTP response (JSON) ◄─────────────────────┘
```

Express request lete hain, validate karte hain, driver ke zariye database se baat karte hain, aur jawab JSON mein bhejte hain.

## 2. Lecture 11 se Kya Badla?

| | Lecture 11 (memory) | Lecture 16 (MongoDB) |
|---|---|---|
| Data kahan | `students` array | MongoDB collection |
| ID | Number (`1, 2, 3`) | `ObjectId` (24 hex characters), field `_id` |
| Restart par data | Ghayab | **Maujood** |
| Handlers | Sync | `async` / `await` |
| Server start | Seedha `listen` | **Pehle database connect**, phir `listen` |

### Zaroori Nukte

- **ObjectId:** URL mein `/students/6ae0d33b506f81d602cb5e89` aata hai (string). Database mein query ke liye `new ObjectId(id)` banana parta hai. Ghalat string `new ObjectId("abc")` error deti hai, isliye pehle `ObjectId.isValid(id)` check karte hain aur ghalat par **400** dete hain.
- **Connect karke listen:** agar database hi na ho tou server chalane ka koi faida nahi. Isliye `await client.connect()` ke baad hi `app.listen(...)`. Connect na ho tou saaf message dekar program band (`process.exit(1)`).
- **Express 5 aur async errors:** Express 5 mein agar `async` handler ke andar error aaye (jaise database down) tou woh khud error-handling middleware tak pohanch jata hai, alag `try/catch` har route mein nahi likhna parta.
- **Connection ek hi:** `MongoClient` ek dafa bana kar poori app mein use karte hain (har request par nayi connection nahi).

---

## 3. Practical — `server.js`

Pehle:

```bash
npm install
```

MongoDB chal raha ho. Phir:

```bash
node server.js
```

Terminal mein:

```
Connected to MongoDB
Server running at http://localhost:3000
```

Agar apni connection string ya port badalna ho tou (PowerShell):

```powershell
$env:MONGODB_URI = "mongodb://127.0.0.1:27017"
$env:PORT = 4000
node server.js
```

### PowerShell Se Test

```powershell
Invoke-RestMethod http://localhost:3000/students
Invoke-RestMethod -Method Post -Uri http://localhost:3000/students -ContentType "application/json" -Body '{"name":"Ali","city":"Karachi"}'
Invoke-RestMethod -Method Put -Uri http://localhost:3000/students/<id> -ContentType "application/json" -Body '{"name":"Ali Khan","city":"Karachi"}'
Invoke-RestMethod -Method Delete -Uri http://localhost:3000/students/<id>
```

`<id>` ki jagah POST ke jawab mein aane wali `_id` lagayen. *(Postman asaan hai.)*

### Expected Results

| Request | Status | Jawab |
|---|---|---|
| `GET /students` (shuru mein) | 200 | `[]` |
| `POST /students` `{"name":"Ali","city":"Karachi"}` | **201** | `{"_id":"6ae0...","name":"Ali","city":"Karachi"}` |
| `POST /students` `{"name":"NoCity"}` | **400** | `{"error":"name and city are required"}` |
| `POST /students` toota hua JSON | **400** | `{"error":"Invalid JSON"}` |
| `GET /students?city=Lahore` | 200 | Sirf Lahore ke students |
| `GET /students/<id>` | 200 | Ek student |
| `GET /students/abc` | **400** | `{"error":"Invalid id"}` |
| `GET /students/aaaaaaaaaaaaaaaaaaaaaaaa` (valid id, hai nahi) | **404** | `{"error":"Student not found"}` |
| `PUT /students/<id>` | 200 | Update hua student |
| `DELETE /students/<id>` | **204** | (khali) |
| `DELETE /students/<id>` (dobara) | **404** | `{"error":"Student not found"}` |
| `GET /kuch-nahi` | 404 | `{"error":"Route not found"}` |

Ids aap ke system par alag hongi.

### Persistence Ka Saboot

1. Kuch students POST karein
2. Server band karein (Ctrl + C) aur dobara `node server.js`
3. `GET /students` — **data wahin hai!** Compass mein `nodejs_course` → `api_students` mein bhi nazar aata hai.

### Code Ke Hisse

- `checkId` — route-level middleware (Lecture 10) jo ghalat id par 400 deta hai
- `isValid(body)` — input validation (hamesha client ka data check karein)
- `insertOne` ka `insertedId` — naye document ki `_id`
- `updateOne` ka `matchedCount === 0` — id mili hi nahi → 404
- `deleteOne` ka `deletedCount === 0` — 404
- Aakhri error middleware — toota JSON → 400, baqi sab → 500 (andar ki detail client ko nahi dikhate, terminal mein log karte hain)

## Common Questions / Confusions

**Q1. `Could not connect to MongoDB: connect ECONNREFUSED`?**
MongoDB service chal nahi rahi. Start karein ya `MONGODB_URI` check karein.

**Q2. `GET /students/123` par 400 kyun?**
`ObjectId` 24 characters ki hex string hoti hai; `123` valid nahi, isliye 400 (404 nahi, kyunke id ki shakl hi ghalat hai).

**Q3. `_id` response mein kyun aati hai?**
MongoDB har document ko `_id` deta hai. Frontend isi se document pehchanta hai.

**Q4. Har route mein `try/catch` kyun nahi?**
Express 5 async errors khud error middleware ko de deta hai. (Express 4 mein har route mein `try/catch` ya `next(error)` karna parta tha — purane tutorials mein yehi milta hai.)

**Q5. Collection ka naam `api_students` kyun?**
Lecture 15 ki `students` collection se alag rakhne ke liye, taake data mix na ho.

## Quick Recap

- Express (routes) + MongoDB driver (data) = persistent REST API
- `_id` ek `ObjectId` hai; query ke liye `new ObjectId(id)`, pehle `ObjectId.isValid(id)`
- Pehle `client.connect()`, phir `app.listen()`
- `insertOne` → 201, `updateOne` (`matchedCount`), `deleteOne` (`deletedCount`) → 404 ya 204
- Input validate karein; errors ke liye 400 / 404 / 500
- Connection string environment variable (`MONGODB_URI`) se, code mein hardcode nahi

**Assignment:** [`assignment.md`](assignment.md)

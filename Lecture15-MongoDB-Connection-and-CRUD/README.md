# Lecture 15 — Connecting Node.js to MongoDB & CRUD

> Tested on **Node.js v22.21.0**, **mongodb driver 7.7.0**, **MongoDB 6.0** (Windows). Driver 7.x ko **Node.js 20.19 ya naya** chahiye.

## Is Lecture Mein Kya Seekhenge

1. Node.js MongoDB se kaise baat karta hai (driver, connection string)
2. `MongoClient`, database aur collection
3. CRUD: `insertOne/Many`, `find/findOne`, `updateOne/Many`, `deleteOne/Many`
4. Filter, sort, limit, projection
5. Connection ko sahi tarah khol kar band karna

**Pichle lectures se link:** MongoDB course mein aap mongosh mein CRUD kar chuke hain. Lecture 13 mein async/await seekha. Ab wohi commands Node.js code se chalayenge — **method ke naam bhi wohi hain**.

---

## 1. Setup

1. **MongoDB chal raha ho.** Local MongoDB aam taur par Windows service ke tor par chalta hai (port `27017`). Check: `mongosh` kholen — connect ho jaye tou theek hai.
2. Is folder mein:
   ```bash
   npm install
   ```
   Yeh `mongodb` driver install karta hai.

## 2. Driver Kya Hai?

**Driver** = ek package jo hamare language (JavaScript) aur database ke darmiyan baat-cheet sambhalta hai. MongoDB ka official Node.js driver `mongodb` package hai.

```
Node.js code ──► mongodb driver ──► MongoDB server (port 27017)
```

### Connection String

```
mongodb://127.0.0.1:27017
```

- `mongodb://` — protocol
- `127.0.0.1` — computer ka address (localhost)
- `27017` — MongoDB ka default port

Cloud (Atlas) ki connection string alag hoti hai (`mongodb+srv://...`) — woh Lecture 21 mein.

## 3. Teen Cheezein

```js
const client = new MongoClient(uri);          // 1. client (connection)
const db = client.db("nodejs_course");        // 2. database
const students = db.collection("students");   // 3. collection
```

MongoDB mein database/collection pehle se banana zaroori nahi — pehla document insert hote hi ban jate hain.

## 4. mongosh vs Node.js

| Kaam | mongosh | Node.js (driver) |
|---|---|---|
| Insert | `db.students.insertOne({...})` | `await students.insertOne({...})` |
| Sab dhoondna | `db.students.find()` | `await students.find().toArray()` |
| Ek dhoondna | `db.students.findOne({name:"Ali"})` | `await students.findOne({name:"Ali"})` |
| Update | `db.students.updateOne({...},{$set:{...}})` | `await students.updateOne({...},{$set:{...}})` |
| Delete | `db.students.deleteMany({...})` | `await students.deleteMany({...})` |

**Do farq:** (1) driver ke saare methods **promise** return karte hain, isliye `await` lagta hai. (2) `find()` ek **cursor** deta hai, array chahiye tou `.toArray()`.

## 5. Practical

### `01-connect.js`

```bash
node 01-connect.js
```

Expected output:

```
Connected to MongoDB
Ping result: OK
Connection closed
```

- `await client.connect()` — connection kholna
- `ping` — chhota command jo database ke jawab dene ki tasdeeq karta hai
- `finally { await client.close() }` — kamyab ho ya na ho, connection hamesha band karein
- MongoDB band ho tou: `Could not connect: connect ECONNREFUSED 127.0.0.1:27017` (aur program phir bhi saaf tarah khatam hota hai)

### `02-crud.js`

```bash
node 02-crud.js
```

Expected output:

```
insertOne  -> acknowledged: true
insertMany -> inserted: 3

All students:
  Ali (Karachi) - 72
  Sara (Lahore) - 88
  Bilal (Karachi) - 35
  Hina (Quetta) - 91

findOne Sara -> Lahore 88
Filter city = Karachi -> [ 'Ali', 'Bilal' ]
marks >= 40, highest first -> [ 'Hina:91', 'Sara:88', 'Ali:72' ]
Top 2 (only names) -> [ { name: 'Hina' }, { name: 'Sara' } ]
Total students -> 4

updateOne Bilal -> matched: 1 modified: 1
updateMany Karachi (+5 marks) -> modified: 2
Bilal now has 60 marks

deleteOne Hina -> deleted: 1
deleteMany marks < 70 -> deleted: 1
Left -> [ 'Ali', 'Sara' ]
```

(File har dafa shuru mein collection khali kar deti hai, isliye output har dafa same aata hai.)

**Samajhne wali baatein:**

| Hissa | Kaam |
|---|---|
| `find({ city: "Karachi" })` | Filter — sirf matching documents |
| `{ marks: { $gte: 40 } }` | Operator (`$gte` = greater than or equal) |
| `.sort({ marks: -1 })` | `-1` = bari se chhoti (descending), `1` = ascending |
| `.limit(2)` | Sirf 2 documents |
| `{ projection: { _id: 0, name: 1 } }` | Sirf `name` dikhao, `_id` nahi |
| `$set` | Sirf diya hua field badlo |
| `$inc` | Number ko barhao/ghatao |
| `matchedCount` / `modifiedCount` | Kitne mile / kitne badle |
| `deletedCount` | Kitne delete hue |

**`_id` kya hai?** Har document ka unique `ObjectId` jo MongoDB khud banata hai (jaise `6ae0d33b506f81d602cb5e88`). Hum ne `_id` insert nahi ki.

Compass kholein aur `nodejs_course` → `students` dekhein: yehi data wahan bhi nazar aata hai.

## Common Questions / Confusions

**Q1. `ECONNREFUSED 127.0.0.1:27017`?**
MongoDB chal nahi raha. Windows Services mein `MongoDB` start karein, ya `mongod` chalayen.

**Q2. `find()` ka result seedha print kiya tou `FindCursor {...}` aaya?**
`await ... .toArray()` lagana bhool gaye.

**Q3. `await` ke baghair chalaya tou?**
Operation shuru ho jata hai lekin hum us ka intezar nahi karte; aksar program pehle khatam ho jata hai ya `Promise { <pending> }` print hota hai.

**Q4. `client.close()` kyun zaroori hai?**
Warna connection khula rehta hai aur script khatam nahi hoti. (Server mein hum connection ek dafa kholte hain aur chalne dete hain — agle lecture mein.)

**Q5. Database/collection kab banta hai?**
Pehla document insert hone par.

**Q6. Kya yeh MongoDB course ka dobara parhna hai?**
Commands wohi hain; naya hissa sirf yeh hai ke unhein JavaScript (async/await) se kaise chalate hain.

## Quick Recap

- `mongodb` driver = Node.js aur MongoDB ke beech pul; connection string batati hai database kahan hai
- `MongoClient` → `db()` → `collection()`
- Methods ke naam mongosh wale hi, lekin `await` ke sath
- `find()` cursor deta hai → `.toArray()`
- Filter, `$set`, `$inc`, sort, limit, projection
- Connection hamesha `try/catch/finally` mein, aur `close()`

**Assignment:** [`assignment.md`](assignment.md)

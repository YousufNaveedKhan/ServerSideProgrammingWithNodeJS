# Lecture 14 — The Event Loop

> Tested on **Node.js v22.21.0** (Windows). Koi package install nahi karna.

## Is Lecture Mein Kya Seekhenge

1. Node.js ka event loop kaise kaam karta hai
2. Call stack, callback queue, microtask queue
3. Code kis **tarteeb** mein chalta hai (`sync` → `nextTick` → promises → timers → `setImmediate`)
4. Main thread block karne ka nuqsan (CPU-heavy kaam)

**Pichle lectures se link:** Lecture 01 mein event loop ka restaurant example (ek waiter) aaya tha, aur limitation yeh batayi thi ke CPU-heavy kaam sab ko rok deta hai. Lecture 12-13 mein callbacks aur promises seekhe. Aaj sab ko jorne wali asal tasveer dekhte hain.

---

## 1. Teen Hissay

```
┌───────────────────────────────────────────────────────────┐
│  Call Stack  : jo code abhi chal raha hai (ek waqt mein ek)│
├───────────────────────────────────────────────────────────┤
│  Node APIs / libuv / OS : timers, files, network ka intezar│
│                           (background mein)                │
├───────────────────────────────────────────────────────────┤
│  Queues : jab kaam ready ho tou callback yahan intezar karta│
│           hai ke call stack khali ho                        │
└───────────────────────────────────────────────────────────┘
        ▲                                         │
        └────────── Event Loop: stack khali? ─────┘
                    tou queue se agla callback utha lo
```

**Event loop** ka kaam: lagatar dekhna ke call stack khali hai ya nahi, aur khali ho tou queue se agla callback stack par chala dena.

Restaurant example: waiter (main thread) order leta hai, kitchen (OS/libuv) ko deta hai, aur jab tak kitchen khana banata hai waiter doosre customers ko dekhta hai. Khana ready hone par (callback queue) waiter jab free ho tou serve kar deta hai.

> **Thread pool:** kuch kaam (file system, crypto, DNS) libuv ke **thread pool** (default 4 threads) mein hote hain, taake main thread free rahe. Lekin **hamara JavaScript code hamesha ek hi main thread par chalta hai.**

## 2. Chalne Ki Tarteeb (Order)

1. **Synchronous code** poora chalta hai (call stack khali hone tak)
2. **`process.nextTick`** queue
3. **Promise (microtask)** queue — `.then`, `await` ke baad ka code
4. **Event loop phases** (barabar chakkar lagata hai):
   - **timers** — `setTimeout`, `setInterval` ke callbacks
   - **poll** — I/O (file, network) ke callbacks
   - **check** — `setImmediate` ke callbacks
   - (aur close callbacks)

**Yaad rakhne ka tareeqa:** `sync` → `nextTick` → `promise` → `timeout` ... Microtasks (nextTick, promises) hamesha event loop ke agle phase se **pehle** chal jate hain.

> **Note:** main file ke andar `setTimeout(fn, 0)` aur `setImmediate(fn)` ka aapas mein order pakka nahi hota. I/O callback ke **andar** `setImmediate` hamesha `setTimeout` se pehle chalta hai (neeche practical mein).

---

## 3. Practical

### `01-event-loop-order.js`

```bash
node 01-event-loop-order.js
```

Expected output:

```
1) Synchronous code (call stack)
2) Synchronous code again - the main file finishes first
3) process.nextTick (runs before promises)
4) Promise .then (microtask)
5) setTimeout 0 (timers phase)
6) setImmediate inside I/O callback (check phase)
7) setTimeout 0 inside I/O callback
```

Dekhein: code mein `setTimeout` sab se pehle likha tha, lekin output mein sab se aakhir mein (5). Sync code ne pehle poora hona tha, phir nextTick, phir promise, phir timer. Aur I/O callback ke andar `setImmediate` (6) `setTimeout` (7) se pehle chala.

### `02-blocking-the-loop.js`

```bash
node 02-blocking-the-loop.js
```

Browser ke **do tabs** mein:

1. Pehle `http://localhost:3000/slow` kholen, **foran** doosre tab mein `http://localhost:3000/fast` kholen
2. Phir `/slow-async` ke sath yehi dobara karein

Humare test ke natayej (taqreeban):

| Test | `/fast` ko kitna waqt laga |
|---|---|
| `/slow` ke baad `/fast` | **~2800 ms** (3 second ka kaam khatam hone tak intezar!) |
| `/slow-async` ke baad `/fast` | **~8 ms** (foran) |

**Wajah:**

- `/slow` mein `busyWait(3000)` main thread ko **3 second ke liye pakar leta hai**. Event loop ko chalne ka mauqa hi nahi milta, isliye `/fast` ki request utha-ni bhi mumkin nahi. Yeh wohi **CPU-heavy kaam** wali limitation hai (Lecture 01).
- `/slow-async` mein `setTimeout` ka intezar background mein hota hai, main thread free rehta hai, isliye `/fast` foran jawab deta hai.

**Asli dunya mein:** bhari calculations (image processing, bari loops, zyada JSON parse) request ke andar na karein. Hal: `worker_threads`, alag process, ya alag service. *(Is course mein sirf masla samajhna hai, hal nahi.)*

## Common Questions / Confusions

**Q1. `setTimeout(fn, 0)` foran kyun nahi chalta?**
Kyunke callback hamesha tab chalta hai jab call stack khali ho jaye. Pehle baaqi sync code (aur microtasks) khatam hote hain.

**Q2. `nextTick` aur `Promise.then` mein kaun pehle?**
`nextTick` pehle, phir promises.

**Q3. Node.js "single-threaded" hai tou thread pool kyun?**
Hamara JS code single thread par chalta hai. Thread pool Node ke andar I/O ke kuch kaam ke liye hai, hum usay seedha control nahi karte.

**Q4. `await` event loop ko block karta hai?**
Nahi. Woh function ko rok kar baqi program ko chalne deta hai; wapas aane par code microtask ke tor par chalta hai.

**Q5. `while` loop ya `JSON.parse` ki bari file server ko kyun rok deti hai?**
Kyunke woh sync CPU kaam hai jo call stack par rehta hai; event loop usay beech mein nahi rok sakta.

## Quick Recap

- Event loop: call stack khali hone par queue se agla callback chalata hai
- Tarteeb: sync → `process.nextTick` → promises → timers → I/O → `setImmediate`
- JS code ek hi main thread par; I/O ke kuch kaam thread pool mein
- CPU-heavy sync kaam main thread ko block kar ke **saari requests rok deta hai**
- Async intezar (`setTimeout`, I/O, `await`) main thread ko free rakhta hai

**Assignment:** [`assignment.md`](assignment.md)

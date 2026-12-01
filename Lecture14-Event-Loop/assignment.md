# Lecture 14 — Assignment: Event Loop

## Task 1 — Output predict karein

Pehle **kaghaz par** output likhein, phir chala kar check karein:

```js
console.log("1");
setTimeout(() => console.log("2"), 0);
Promise.resolve().then(() => console.log("3"));
process.nextTick(() => console.log("4"));
console.log("5");
```

Expected output:

```
1
5
4
3
2
```

Har number kyun is tarteeb mein aaya, 3-4 lines mein samjhayen.

## Task 2 — Busy loop se timer late

Ek script likhein jo:

1. `setTimeout` se 100 ms baad `Timer fired after 1000+ ms (asked for 100 ms)` print karne ka timer lagaye (print karne se pehle waqai check karein ke 1000 ms se zyada guzre hain: `Date.now() - start >= 1000`)
2. Phir **1 second ka busy `while` loop** chalaye
3. Loop ke baad `Busy loop finished` print kare

Expected output:

```
Busy loop finished
Timer fired after 1000+ ms (asked for 100 ms)
```

Ek line mein likhein: timer 100 ms par kyun nahi chala?

## Task 3 — Server mein khud dekhein

`02-blocking-the-loop.js` mein ek naya route `/count` add karein jo `for` loop se 0 se 3 billion tak ginti kare (ya jitni der 2-3 second lage) aur phir `Done` bheje. Browser ke do tabs mein `/count` aur `/fast` kholen aur `/fast` ka waqt note karein.

## Task 4 — Chhote jawab

1. Node.js single-threaded hai, phir bhi hazaron requests kaise handle kar leta hai?
2. Kaun se kaam server ki request ke andar nahi karne chahiyen aur kyun?

## Submit Karein

- Task 1 ka jawab aur tashreeh
- Task 2 ki file
- Task 3 ka screenshot/note (`/fast` ko kitna waqt laga)
- Task 4 ke jawab

# Lecture 04 — Node.js Events aur EventEmitter

## Is Lecture Mein Kya Seekhenge

1. Events kya hote hain aur Node.js unhain kahan use karta hai
2. `EventEmitter` se listener register aur event emit karna
3. `on()` aur `once()` ka farq
4. Apni class ko `EventEmitter` se extend karna

## 1. Event Kya Hai?

Event ek notification hai ke koi cheez ho chuki hai, jaise:

- User ne button click kiya
- File parhni mukammal hui
- Server ne request receive ki
- `Shop` ne order place kiya

Node.js built-in `events` module ki class `EventEmitter` events bhejne aur sunne ka structure deti hai.

```js
const EventEmitter = require("events");
const emitter = new EventEmitter();
```

## 2. Listener Aur Emit

Listener ko `on()` se register karte hain. Event ko `emit()` se bhejte hain.

```js
emitter.on("greet", (name) => {
  console.log(`Hello, ${name}!`);
});

emitter.emit("greet", "Ali");
```

Ek event ke liye aik se zyada listeners ho sakte hain. Jab event emit hota hai, registered listeners unhi tarteeb mein chalenge jis tarteeb mein register hue hain.

## 3. `on()` aur `once()`

- `on()` listener har dafa chalega jab event emit hoga
- `once()` listener sirf pehli dafa chalega

```js
emitter.once("start", () => console.log("starting..."));

emitter.emit("start"); // chalega
emitter.emit("start"); // dobara nahi chalega
```

## 4. Practical — `01-events.js`

```bash
node 01-events.js
```

Code teen examples dikhata hai:

1. Greet event par do listeners
2. Start event ko `once()` se sirf ek dafa chalana
3. `Shop` class mein custom `order` event

Expected output ka khulasa:

```text
Hello, Abu Hurerah!
(second listener), Welcome, Abu Hurerah!
starting...
Order placed for Burger
Kitchen: preparing your Burger
Billing: invoice for your Burger
```

`Shop` ki `placeOrder()` method pehle order ka text print karti hai, phir `order` event emit karti hai. `Shop` ke listeners event receive karne ke baad apna kaam chalaate hain.

## Common Questions / Confusions

**Q1. `emit()` synchronous hai ya asynchronous?**
Listeners ko seedha call karta hai, is file mein unka code synchronous order mein chalta hai.

**Q2. Agar listener na ho aur event emit ho to kya hoga?**
Koi error nahi hota; event bas kisi listener ko nahi milta.

**Q3. `EventEmitter` events banane se performance improve hoti hai?**
Ye alag components ko loose coupling ke zariye communicate karne mein madad deta hai, magar har jagah shuru karne ki zarurat nahi.

## Quick Recap

- `const EventEmitter = require("events")`
- `emitter.on(eventName, listener)`
- `emitter.once(eventName, listener)` sirf ek martaba
- `emitter.emit(eventName, ...arguments)`
- Custom class ko `extends EventEmitter` karke apne events banaye ja sakte hain

**Assignment:** [`assignment.md`](assignment.md)

// 01-event-loop-order.js
// In which ORDER does Node.js run different kinds of code?
// Run: node 01-event-loop-order.js

const fs = require("fs");

console.log("1) Synchronous code (call stack)");

setTimeout(() => console.log("5) setTimeout 0 (timers phase)"), 0);

Promise.resolve().then(() => console.log("4) Promise .then (microtask)"));

process.nextTick(() => console.log("3) process.nextTick (runs before promises)"));

console.log("2) Synchronous code again - the main file finishes first");
 
// ---- Inside an I/O callback, setImmediate always runs before setTimeout ----
setTimeout(() => {
  fs.readFile(__filename, () => {
    setTimeout(() => console.log("7) setTimeout 0 inside I/O callback"), 0);
    setImmediate(() => console.log("6) setImmediate inside I/O callback (check phase)"));
  });
}, 50);

// Summary of the order:
//   1. All synchronous code finishes (call stack becomes empty)
//   2. process.nextTick queue
//   3. Promise (microtask) queue
//   4. Event loop phases: timers -> poll (I/O) -> check (setImmediate) -> repeat

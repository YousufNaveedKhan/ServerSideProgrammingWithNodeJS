# Lecture 04 — Assignment: Events

## Task 1
`01-events.js` ko chala kar output dekhein aur har listener ke chalne ki wajah likhein.

## Task 2
Apni `TaskManager` class banayein jo `EventEmitter` ko extend kare.

```js
class TaskManager extends EventEmitter {
  addTask(taskName) {
    // 1. console par "Task added: <name>" print karein
    // 2. "taskAdded" event emit karein
  }
}
```

Listeners banayein jo:
- Task ka naam print karein
- Agar task ka naam ho to `"Total tasks: 1"` jaisa count update karein

## Task 3
Ek `save` event banayein aur `once()` se sirf pehli save notification dikhayein. Do dafa `emit()` karke result ka farq samjhaein.

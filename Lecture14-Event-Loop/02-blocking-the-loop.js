// 02-blocking-the-loop.js
// Node.js runs our JavaScript on ONE main thread. If that thread is busy, nothing else can run.
// Run: node 02-blocking-the-loop.js
// Test: open /slow in one browser tab and, right after, /fast in another tab.
//       Then try /slow-async instead of /slow.

const http = require("http");

// A CPU-heavy task: keeps the thread busy for 3 seconds (blocks the event loop)
function busyWait(ms) {
  const end = Date.now() + ms;
  while (Date.now() < end) {
    // do nothing, just burn CPU
  }
}

const server = http.createServer((req, res) => {
  const started = Date.now();
  console.log("Request:", req.url);

  if (req.url === "/fast") {
    res.end("Fast response\n");
  } else if (req.url === "/slow") {
    busyWait(3000); // BLOCKING: nobody else is served for 3 seconds
    res.end("Slow (blocking) response\n");
  } else if (req.url === "/slow-async") {
    // NON-blocking: the timer waits in the background, the thread stays free
    setTimeout(() => res.end("Slow (non-blocking) response\n"), 3000);
  } else {
    res.statusCode = 404;
    res.end("Not found\n");
  }

  res.on("finish", () => console.log(`Finished ${req.url} after ${Date.now() - started} ms`));
});

server.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});

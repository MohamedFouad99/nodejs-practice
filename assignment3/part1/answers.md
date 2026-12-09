# Assignment 3 — Part 1: Node Internals

## 1. What is the Node.js Event Loop?

The event loop is the mechanism that lets Node.js run non-blocking I/O on a single JavaScript thread.
JavaScript runs on one thread, but slow work (files, network, timers) is handed off to the system or to
libuv. When that work finishes, its callback is queued, and the event loop keeps checking: "is the call
stack empty? Then take the next ready callback and run it."

The loop goes through phases in order, on every iteration ("tick"):

1. **timers** – callbacks from `setTimeout` / `setInterval` whose time has passed.
2. **pending callbacks** – some system I/O callbacks deferred from the previous loop.
3. **idle / prepare** – internal use.
4. **poll** – waits for new I/O events and runs their callbacks (most I/O callbacks run here).
5. **check** – `setImmediate` callbacks.
6. **close callbacks** – e.g. `socket.on("close")`.

Between every callback, Node drains the **microtask queues**: first `process.nextTick`, then Promise
callbacks (`.then`, `await`). The loop exits when nothing is left to wait for.

```js
console.log("1");
setTimeout(() => console.log("timeout"), 0);
setImmediate(() => console.log("immediate"));
Promise.resolve().then(() => console.log("promise"));
process.nextTick(() => console.log("nextTick"));
console.log("2");
// 1, 2, nextTick, promise, timeout, immediate  (timeout/immediate order can vary in the main module)
```

## 2. What is Libuv and What Role Does It Play in Node.js?

libuv is a C library that Node.js is built on. It gives Node its asynchronous, cross-platform I/O. Its jobs:

- **Implements the event loop** and all its phases.
- **Talks to the operating system's async APIs** (epoll on Linux, kqueue on macOS, IOCP on Windows) for
  network sockets, so thousands of connections can be watched without extra threads.
- **Provides the thread pool** for work the OS cannot do asynchronously: file system operations, DNS
  lookups (`dns.lookup`), `crypto` (e.g. `pbkdf2`, `scrypt`), and `zlib` compression.
- Handles timers, child processes, signals, and pipes, with the same API on every OS.

So V8 runs the JavaScript, and libuv does the waiting and the background work.

## 3. How Does Node.js Handle Asynchronous Operations Under the Hood?

1. Your JS calls an async API, for example `fs.readFile(path, cb)`.
2. Node's C++ bindings pass the request to libuv and return immediately; JS keeps running.
3. libuv does the work:
   - **Network I/O** → registered with the OS's non-blocking mechanism (epoll/kqueue/IOCP).
   - **File system, DNS, crypto, zlib** → sent to a worker in the **thread pool**.
4. When the work finishes, libuv puts the callback in the right queue.
5. Once the call stack is empty, the event loop picks the callback up in the matching phase and V8 runs it.
6. Promise-based APIs (`fs/promises`, `await`) work the same way; the result resolves a Promise, and its
   `.then` continuation runs as a microtask.

## 4. Difference Between the Call Stack, Event Queue, and Event Loop

| | What it is | Role |
|---|---|---|
| **Call Stack** | Where V8 tracks the functions currently running (LIFO). | Runs synchronous code one frame at a time. While it is busy, nothing else runs. |
| **Event (Callback) Queue** | Lists of callbacks that are ready to run (timers queue, I/O queue, check queue, plus the microtask queues). | Holds finished async work, waiting for its turn (FIFO). |
| **Event Loop** | The loop that connects the two. | When the call stack is empty, it moves the next callback from a queue onto the stack, phase by phase. |

```js
console.log("A");                         // call stack → runs now
setTimeout(() => console.log("B"), 0);    // callback goes to the timers queue
console.log("C");                         // call stack → runs now
// A, C, B  → B runs only after the stack is empty and the loop reaches the timers phase
```

## 5. What is the Node.js Thread Pool and How to Set Its Size?

The thread pool is a set of worker threads managed by libuv. It runs tasks that would otherwise block the
main thread and that have no async OS API: most `fs` operations, `dns.lookup`, `crypto.pbkdf2` /
`scrypt` / `randomBytes`, and `zlib`. The default size is **4** threads (maximum 1024).

Set it with the `UV_THREADPOOL_SIZE` environment variable, **before** the pool is first used:

```bash
UV_THREADPOOL_SIZE=8 node app.js
```

```js
// or at the very top of the entry file, before any fs/crypto/dns call
process.env.UV_THREADPOOL_SIZE = 8;
```

Example: run 8 `crypto.pbkdf2` calls with the default size; they finish in two batches of 4. With size 8,
they finish together.

## 6. How Does Node.js Handle Blocking and Non-Blocking Code?

- **Blocking code** runs on the main thread and must finish before anything else can happen:
  `fs.readFileSync`, long loops, heavy `JSON.parse`, CPU-heavy math. While it runs, the event loop is
  stuck, so the server cannot answer any other request.
- **Non-blocking code** starts the work, hands it to libuv/the OS, and returns at once. The result comes
  back later through a callback, Promise, or `await`, and the main thread stays free meanwhile.

```js
// Blocking
const data = fs.readFileSync("file.txt", "utf8");
console.log(data);
console.log("after");          // waits for the file

// Non-blocking
fs.readFile("file.txt", "utf8", (err, data) => console.log(data));
console.log("after");          // runs first
```

Best practice: use async APIs in servers, keep sync APIs for startup scripts, and move CPU-heavy work to
`worker_threads` or a child process so it does not block the loop.

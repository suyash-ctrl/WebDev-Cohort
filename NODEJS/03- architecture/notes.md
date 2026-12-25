# Node.js Request Flow, Event Loop & Thread Pool (Revision Notes)

## 1. High-Level Request Flow

1. A request comes into **Node.js**.
2. The request waits in the **event queue**.
3. The **event loop** watches the event queue and pulls requests one by one using **FIFO** (First-In, First-Out).
4. Node checks whether the request is **non-blocking (async)** or **blocking (sync)**:
   - **Non-blocking (async):** Process it, then send the response back to the client.
   - **Blocking (sync):** Send it to the **thread pool** (worker threads), wait for a worker thread to finish, return the thread to the pool, get the result back, and send the response to the client.

```text
Client Request
      │
      ▼
 Event Queue
      │  (FIFO, one by one)
      ▼
 Event Loop ──► Non-Blocking (Async) ──► Process ──► Response to Client
      │
      └──► Blocking (Sync) ──► Thread Pool (checks for free worker)
                                    │
                                    ▼
                              Worker finishes & returns to pool
                                    │
                                    ▼
                              Result ──► Response to Client
```

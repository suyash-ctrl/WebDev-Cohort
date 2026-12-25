request comes into node js
then request queues in event queue

then queues listed in event queues go into event loop based on fifo principle. the event loop watches the event queue and take request from queue one by one

the request can be either blocking opperation(sync task) or non blocking operations(async task)

if non blocking operattion-> process it, send the response back to the client

if blocking operation -> go to a thread pool, its a pool with many threads, the threads are workers responsible of completing a blockin operation. the blocking operation checks whether the pool has a free thread, the thread does the work, goes back into the pool, returns the result and then the response is sent bacck to the client

Sync..Blocking
fs.writeFileSync("test.txt","hello");
async..non-blocking
fs.writeFile("test.txt", "hello", (err)=>{})

default thread pool size is 4
max? depends on number of cpu cores. if 8core cpu, max threads would be 8
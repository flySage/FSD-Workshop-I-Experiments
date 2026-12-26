# Experiment 1 – Node.js Event-Driven Programming and Event Loop

**Aim:** Create custom `EventEmitter` events named `greet` and `exit`, simulate DOM-like click listeners, and observe the event loop using `process.nextTick()`, `setTimeout()` and `setImmediate()`.

## Requirements

Node.js LTS. No external npm packages are required.

## Steps to run

```bash
cd Experiment-01-Event-Loop
npm start
```

## What the program does

1. Registers and emits `greet` and `exit` events.
2. Registers two listeners on a simulated button's `click` event and emits it.
3. Schedules a `process.nextTick()`, a zero-delay timer and a `setImmediate()` callback around synchronous log statements.

## Expected result

The greet, exit and click-listener messages appear. `Synchronous start` and `Synchronous end` appear before queued callbacks. `process.nextTick()` runs before the event loop continues to timer/check callbacks. The relative order of `setTimeout(0)` and `setImmediate()` scheduled from the main module may vary; that variation is expected.

Capture the actual terminal output as `output/Experiment-01.png`.

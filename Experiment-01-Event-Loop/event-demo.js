import { EventEmitter } from "node:events";

// Custom EventEmitter: greet and exit events.
const customEvents = new EventEmitter();
customEvents.on("greet", (name) => console.log(`Hello, ${name}!`));
customEvents.on("exit", (code) => console.log(`Exit event received with code ${code}.`));
customEvents.emit("greet", "Student");
customEvents.emit("exit", 0);

// DOM-like click event with two independent listeners.
const button = new EventEmitter();
button.on("click", () => console.log("Listener 1: button clicked"));
button.on("click", () => console.log("Listener 2: update interface"));
button.emit("click");

// Event-loop demonstration. The relative order of setTimeout(0) and
// setImmediate() from the main module is not guaranteed by Node.js.
console.log("1. Synchronous start");
process.nextTick(() => console.log("2. process.nextTick callback"));
setTimeout(() => console.log("3. setTimeout callback"), 0);
setImmediate(() => console.log("4. setImmediate callback"));
console.log("5. Synchronous end");

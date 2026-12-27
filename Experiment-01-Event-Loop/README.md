
# Experiment 1: Node.js Event-Driven Programming and Event Loop

## Aim
To understand event-driven programming using EventEmitter and observe the Node.js Event Loop.

## Software Required
- Node.js
- Visual Studio Code

## Procedure
1. Created a project using `npm init -y`.
2. Imported EventEmitter from the built-in events module.
3. Created custom greet and exit events.
4. Registered two click event listeners.
5. Used process.nextTick(), setTimeout() and setImmediate().
6. Executed the program using `node event-demo.js`.

## How to Run
```bash
node event-demo.js
```

## Result
Successfully created custom events and observed the execution order of synchronous code and event loop callbacks.

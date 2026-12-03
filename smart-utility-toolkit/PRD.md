# PRD: Smart Utility Toolkit (Lab Assignment 1)

## Overview
A collection of backend mini-utilities built exclusively with Node.js core modules (`process`, `http`, `fs`, `crypto`, `path`) and custom CommonJS modules (`module.exports` / `require`), with zero external npm dependencies.

## Scope & Requirements
1. **CLI-Based Calculator (`calculator.js`)**: Uses `process.argv` to perform `add`, `sub`, `mul`, `div` operations with graceful handling of invalid operations, non-numeric inputs, and division by zero.
2. **Custom Modules (`modules/isEven.js`, `modules/logger.js`) & Demo (`app.js`)**: Demonstrates modular programming with `module.exports` and `require()`, timestamped logging, and execution-flow console analysis.
3. **Basic HTTP Server (`server.js`)**: Built with `http` module on port `3000`, serving `/`, `/about`, `/contact`, and `404` for invalid routes, logging incoming requests.
4. **File Manager (`fileManager.js`)**: Performs Create (`writeFile`), Read (`readFile`), Update (`appendFile`), and Delete (`unlink`) operations on `test.txt` using `fs`, handling missing file errors gracefully and demonstrating async vs sync execution order.
5. **Random Dice Generator (`dice.js`)**: Uses `crypto.randomInt(1, 7)` to simulate single and multiple dice rolls in a loop.

const logger = require('./modules/logger');

const [, , operation, rawA, rawB] = process.argv;

logger.log(`CLI Calculator invoked with args: [${process.argv.slice(2).join(', ')}]`);

if (!operation || rawA === undefined || rawB === undefined) {
  console.log('Usage: node calculator.js <add|sub|mul|div> <num1> <num2>');
  process.exit(1);
}

const a = Number(rawA);
const b = Number(rawB);

if (Number.isNaN(a) || Number.isNaN(b)) {
  logger.error('Both operands must be valid numbers.');
  process.exit(1);
}

let result;
switch (operation.toLowerCase()) {
  case 'add':
    result = a + b;
    break;
  case 'sub':
  case 'subtract':
    result = a - b;
    break;
  case 'mul':
  case 'multiply':
    result = a * b;
    break;
  case 'div':
  case 'divide':
    if (b === 0) {
      logger.error('Division by zero is not allowed.');
      process.exit(1);
    }
    result = a / b;
    break;
  default:
    logger.error(`Invalid operation "${operation}". Supported: add, sub, mul, div`);
    process.exit(1);
}

console.log(`Result: ${result}`);

const isEven = require('./modules/isEven');
const logger = require('./modules/logger');

logger.log('--- Custom Module Reusability Demo ---');

const sampleNumbers = [2, 7, 10, 15, 42];
for (const n of sampleNumbers) {
  console.log(`${n} is ${isEven(n) ? 'Even' : 'Odd'}`);
}

logger.log('--- Demo Complete ---');

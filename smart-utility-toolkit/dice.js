const crypto = require('crypto');
const logger = require('./modules/logger');

function rollDice() {
  return crypto.randomInt(1, 7);
}

const rolls = Number(process.argv[2]) || 5;

logger.log(`Rolling dice ${rolls} time(s) using crypto.randomInt...`);

for (let i = 1; i <= rolls; i++) {
  const value = rollDice();
  console.log(`Roll #${i} - Dice Rolled: ${value}`);
}

/**
 * Custom module to check if a number is even.
 * @param {number} num
 * @returns {boolean}
 */
function isEven(num) {
  if (typeof num !== 'number' || Number.isNaN(num)) {
    throw new TypeError('Input must be a valid number');
  }
  return num % 2 === 0;
}

module.exports = isEven;

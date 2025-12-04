// roman.js

// Custom error classes extending the native Error class
class OutOfRangeError extends Error {
  constructor(message) {
    super(message);
    this.name = "OutOfRangeError";
  }
}

class InvalidRomanNumeralError extends Error {
  constructor(message) {
    super(message);
    this.name = "InvalidRomanNumeralError";
  }
}

class NotIntegerError extends Error {
  constructor(message) {
    super(message);
    this.name = "NotIntegerError";
  }
}

// Data structure mapping Roman numerals to integers [2]
// In JS, an Array of Arrays preserves order, similar to the Python Tuple of Tuples.
const ROMAN_NUMERAL_MAP = [
  ['M', 1000], ['CM', 900], ['D', 500], ['CD', 400],
  ['C', 100],  ['XC', 90],  ['L', 50],  ['XL', 40],
  ['X', 10],   ['IX', 9],   ['V', 5],   ['IV', 4],
  ['I', 1]
];

// Regex pattern for validating Roman numerals [4]
const ROMAN_NUMERAL_PATTERN = /^M{0,3}(CM|CD|D?C{0,3})(XC|XL|L?X{0,3})(IX|IV|V?I{0,3})$/;

/**
 * Converts an integer to a Roman numeral.
 */
const toRoman = (n) => {
  // Check for non-integers [5]
  if (!Number.isInteger(n)) {
    throw new NotIntegerError('Non-integers can not be converted');
  }

  // Check for out of range (1..3999) [6, 7]
  if (n <= 0 || n > 3999) {
    throw new OutOfRangeError('Number out of range (must be 1..3999)');
  }

  let result = '';
  
  // Iterate through the map to build the numeral [2]
  for (const [numeral, integer] of ROMAN_NUMERAL_MAP) {
    while (n >= integer) {
      result += numeral;
      n -= integer;
    }
  }

  return result;
};

/**
 * Converts a Roman numeral string to an integer.
 */
const fromRoman = (s) => {
  // Validate the string against the regex pattern [4]
  if (!s || !ROMAN_NUMERAL_PATTERN.test(s)) {
    throw new InvalidRomanNumeralError(`Invalid Roman numeral: ${s}`);
  }

  let result = 0;
  let index = 0;

  // Iterate through map and match substrings [3]
  for (const [numeral, integer] of ROMAN_NUMERAL_MAP) {
    // Check if the current slice matches the numeral
    while (s.substring(index, index + numeral.length) === numeral) {
      result += integer;
      index += numeral.length;
    }
  }

  return result;
};

// Exporting using CommonJS syntax for compatibility with standard Jest setups [8]
module.exports = {
  toRoman,
  fromRoman,
  OutOfRangeError,
  InvalidRomanNumeralError,
  NotIntegerError
};

console.log(toRoman(46))
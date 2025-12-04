// roman.test.js
const { 
  toRoman, 
  fromRoman, 
  OutOfRangeError, 
  NotIntegerError,
  InvalidRomanNumeralError 
} = require('./roman');

// Known values from source [9]
const KNOWN_VALUES = [
  [1, 'I'], [2, 'II'], [3, 'III'], [4, 'IV'], [5, 'V'],
  [10, 'X'], [50, 'L'], [100, 'C'], [500, 'D'], [1000, 'M'],
  [31, 'XXXI'], [148, 'CXLVIII'], [294, 'CCXCIV'], [312, 'CCCXII'],
  [421, 'CDXXI'], [528, 'DXXVIII'], [3999, 'MMMCMXCIX']
];

describe('toRoman', () => {
  // Testing known values [9]
  test.each(KNOWN_VALUES)('converts %i to %s', (integer, numeral) => {
    expect(toRoman(integer)).toBe(numeral);
  });

  // Testing bad input: Too large [10]
  test('should throw OutOfRangeError for input > 3999', () => {
    expect(() => toRoman(4000)).toThrow(OutOfRangeError);
  });

  // Testing bad input: Zero [12]
  test('should throw OutOfRangeError for 0', () => {
    expect(() => toRoman(0)).toThrow(OutOfRangeError);
  });

  // Testing bad input: Negative [12]
  test('should throw OutOfRangeError for negative numbers', () => {
    expect(() => toRoman(-1)).toThrow(OutOfRangeError);
  });

  // Testing bad input: Non-integer [13]
  test('should throw NotIntegerError for non-integers', () => {
    expect(() => toRoman(0.5)).toThrow(NotIntegerError);
  });
});

describe('fromRoman', () => {
  // Testing known values (Reverse) [14]
  test.each(KNOWN_VALUES)('converts %s back to %i', (integer, numeral) => {
    expect(fromRoman(numeral)).toBe(integer);
  });

  // Round-trip test for all valid numbers [11]
  test('sanity check: fromRoman(toRoman(n)) == n for 1..3999', () => {
    for (let i = 1; i < 4000; i++) {
      const numeral = toRoman(i);
      const result = fromRoman(numeral);
      expect(result).toBe(i);
    }
  });

  // Testing invalid Roman numerals (Regex check) [15, 16]
  test('should throw InvalidRomanNumeralError for repeated numerals like "MMMM"', () => {
    expect(() => fromRoman('MMMM')).toThrow(InvalidRomanNumeralError);
  });

  test('should throw InvalidRomanNumeralError for malformed antecedents like "IIMXCC"', () => {
    expect(() => fromRoman('IIMXCC')).toThrow(InvalidRomanNumeralError);
  });
});
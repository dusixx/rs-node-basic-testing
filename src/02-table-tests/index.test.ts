// Uncomment the code below and write your tests
import { simpleCalculator, Action } from './index';

const testCases = [
  // Add
  { a: 1, b: 2, action: Action.Add, expected: 3 },
  { a: 2, b: 2, action: Action.Add, expected: 4 },
  { a: 3, b: 2, action: Action.Add, expected: 5 },
  // Subtract
  { a: 10, b: 20, action: Action.Subtract, expected: -10 },
  { a: 200, b: 3, action: Action.Subtract, expected: 197 },
  { a: 30, b: 30, action: Action.Subtract, expected: 0 },
  // Multiply
  { a: 10, b: -5, action: Action.Multiply, expected: -50 },
  { a: 400, b: 0, action: Action.Multiply, expected: 0 },
  { a: 34, b: 13, action: Action.Multiply, expected: 442 },
  // Divide
  { a: 30, b: -15, action: Action.Divide, expected: -2 },
  { a: 23, b: 0, action: Action.Divide, expected: Infinity },
  { a: 121, b: 11, action: Action.Divide, expected: 11 },
  // Exponentiate
  { a: 14, b: 2, action: Action.Exponentiate, expected: 196 },
  { a: 23, b: 0, action: Action.Exponentiate, expected: 1 },
  { a: 2, b: 10, action: Action.Exponentiate, expected: 1024 },
  // Invalid action
  { a: 14, b: 2, action: '&&*', expected: null },
  { a: 23, b: 0, action: '^^', expected: null },
  { a: 2, b: 10, action: '%)', expected: null },
  // Invalid arguments
  { a: '8e9', b: 2, action: Action.Add, expected: null },
  { a: 23, b: null, action: Action.Multiply, expected: null },
  { a: 'sasa', b: 'sa', action: Action.Exponentiate, expected: null },
];

describe('simpleCalculator', () => {
  test.each(testCases)(
    `$a $action $b to equal $expected`,
    ({ a, b, action, expected }) => {
      expect(simpleCalculator({ a, b, action })).toBe(expected);
    },
  );
});

// Uncomment the code below and write your tests
import { simpleCalculator, Action } from './index';

describe('simpleCalculator tests', () => {
  test('should add two numbers', () => {
    expect(simpleCalculator({ a: 100, b: 234, action: Action.Add })).toBe(334);
  });

  test('should subtract two numbers', () => {
    expect(simpleCalculator({ a: 200, b: 150, action: Action.Subtract })).toBe(
      50,
    );
  });

  test('should multiply two numbers', () => {
    expect(simpleCalculator({ a: 20, b: 15, action: Action.Multiply })).toBe(
      300,
    );
  });

  test('should divide two numbers', () => {
    expect(simpleCalculator({ a: 200, b: 40, action: Action.Divide })).toBe(5);
  });

  test('should exponentiate two numbers', () => {
    expect(simpleCalculator({ a: 2, b: 10, action: Action.Exponentiate })).toBe(
      1024,
    );
  });

  test('should return null for invalid action', () => {
    expect(simpleCalculator({ a: 200, b: 150, action: 'unknown' })).toBeNull();
  });

  test('should return null for invalid arguments', () => {
    expect(
      simpleCalculator({ a: '10', b: 150, action: Action.Add }),
    ).toBeNull();
  });
});

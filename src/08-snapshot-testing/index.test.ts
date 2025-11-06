import { generateLinkedList } from './index';

describe('generateLinkedList', () => {
  test('should generate linked list from values 1', () => {
    expect(generateLinkedList([...'abcd'])).toStrictEqual({
      value: 'a',
      next: {
        value: 'b',
        next: {
          value: 'c',
          next: { value: 'd', next: { value: null, next: null } },
        },
      },
    });
  });

  test('should generate linked list from values 2', () => {
    expect(generateLinkedList([...'abcd'])).toMatchSnapshot();
  });
});

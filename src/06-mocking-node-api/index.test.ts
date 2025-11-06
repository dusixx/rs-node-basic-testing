// Uncomment the code below and write your tests
import { readFileAsynchronously, doStuffByTimeout, doStuffByInterval } from '.';
import path from 'path';
import fs from 'fs';
import fsPromises from 'fs/promises';

describe('doStuffByTimeout', () => {
  beforeAll(() => {
    jest.useFakeTimers();
  });

  afterAll(() => {
    jest.useRealTimers();
  });

  test('should set timeout with provided callback and timeout', () => {
    const tio = 999;
    const callback = jest.fn();
    const setTimeoutSpy = jest.spyOn(globalThis, 'setTimeout');

    doStuffByTimeout(callback, tio);
    expect(setTimeoutSpy).toHaveBeenCalledWith(callback, tio);
  });

  test('should call callback only after timeout', () => {
    const tio = 1000;
    const callback = jest.fn();

    doStuffByTimeout(callback, tio);
    expect(callback).not.toHaveBeenCalled();
    jest.advanceTimersByTime(tio);
    expect(callback).toHaveBeenCalled();
  });
});

describe('doStuffByInterval', () => {
  beforeAll(() => {
    jest.useFakeTimers();
  });

  afterAll(() => {
    jest.useRealTimers();
  });

  test('should set interval with provided callback and timeout', () => {
    const tio = 1000;
    const callback = jest.fn();
    const setIntervalSpy = jest.spyOn(globalThis, 'setInterval');

    doStuffByInterval(callback, tio);
    expect(setIntervalSpy).toHaveBeenCalledWith(callback, tio);
  });

  test('should call callback multiple times after multiple intervals', () => {
    const tio = 1000;
    const times = 4;
    const callback = jest.fn();

    doStuffByInterval(callback, tio);
    expect(callback).not.toHaveBeenCalled();

    for (let i = 0; i < times; i += 1) {
      jest.advanceTimersByTime(tio);
      expect(callback).toHaveBeenCalledTimes(i + 1);
    }
  });
});

describe('readFileAsynchronously', () => {
  const fakePath = 'fakepath';
  const fakeContents = 'fakecontents';

  test('should call join with pathToFile', async () => {
    const joinSpy = jest.spyOn(path, 'join');
    await readFileAsynchronously(fakePath);
    expect(joinSpy).toHaveBeenCalledWith(__dirname, fakePath);
  });

  test('should return null if file does not exist', async () => {
    const existsSyncSpy = jest.spyOn(fs, 'existsSync');
    existsSyncSpy.mockReturnValue(false);
    expect(await readFileAsynchronously(fakePath)).toBeNull();
  });

  test('should return file content if file exists', async () => {
    const readFileSpy = jest.spyOn(fsPromises, 'readFile');
    const existsSyncSpy = jest.spyOn(fs, 'existsSync');

    existsSyncSpy.mockReturnValue(true);
    readFileSpy.mockResolvedValue(fakeContents);
    expect(await readFileAsynchronously(fakePath)).toBe(fakeContents);
  });
});

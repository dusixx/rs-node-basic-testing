// Uncomment the code below and write your tests
import {
  getBankAccount,
  BankAccount,
  InsufficientFundsError,
  TransferFailedError,
  SynchronizationFailedError,
} from '.';
import lodash from 'lodash';

describe('BankAccount', () => {
  test('should create account with initial balance', () => {
    const acc = getBankAccount(20);
    expect(acc).toBeInstanceOf(BankAccount);
    expect(acc.getBalance()).toBe(20);
  });

  test('should throw InsufficientFundsError error when withdrawing more than balance', () => {
    const account = getBankAccount(0);
    expect(() => account.withdraw(10)).toThrow(InsufficientFundsError);
  });

  test('should throw error when transferring more than balance', () => {
    const acc1 = getBankAccount(0);
    const acc2 = getBankAccount(0);
    expect(() => acc1.transfer(10, acc2)).toThrow(InsufficientFundsError);
  });

  test('should throw error when transferring to the same account', () => {
    const acc = getBankAccount(0);
    expect(() => acc.transfer(10, acc)).toThrow(TransferFailedError);
  });

  test('should deposit money', () => {
    const acc = getBankAccount(0);
    expect(acc.deposit(100).getBalance()).toBe(100);
  });

  test('should withdraw money', () => {
    const acc = getBankAccount(120);
    expect(acc.withdraw(100).getBalance()).toBe(20);
  });

  test('should transfer money', () => {
    const acc1 = getBankAccount(100);
    const acc2 = getBankAccount(0);
    acc1.transfer(30, acc2);
    expect(acc1.getBalance()).toBe(70);
    expect(acc2.getBalance()).toBe(30);
  });

  test('fetchBalance should return number in case if request did not failed', async () => {
    const acc = getBankAccount(0);
    jest.spyOn(lodash, 'random').mockReturnValue(15);
    expect(await acc.fetchBalance()).toBe(15);
  });

  test('should set new balance if fetchBalance returned number', async () => {
    const acc = getBankAccount(0);
    jest.spyOn(lodash, 'random').mockReturnValue(25);
    await acc.synchronizeBalance();
    expect(acc.getBalance()).toBe(25);
  });

  test('should throw SynchronizationFailedError if fetchBalance returned null', async () => {
    const acc = getBankAccount(0);
    jest.spyOn(lodash, 'random').mockReturnValue(0);
    await expect(acc.synchronizeBalance()).rejects.toThrow(
      SynchronizationFailedError,
    );
  });
});

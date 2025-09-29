import { transactionService } from '../transactionService';
import { CreateTransactionRequest } from '../types';

describe('TransactionService', () => {
  beforeEach(() => {
    transactionService.reset();
  });

  describe('createTransaction', () => {
    it('should create a transaction with valid data', () => {
      const transactionData: CreateTransactionRequest = {
        amount: 100.50,
        description: 'Test transaction',
      };

      const transaction = transactionService.createTransaction(transactionData);

      expect(transaction).toMatchObject({
        id: '1',
        amount: 100.50,
        description: 'Test transaction',
      });
      expect(transaction.timestamp).toBeInstanceOf(Date);
    });

    it('should increment ID for multiple transactions', () => {
      const transaction1 = transactionService.createTransaction({
        amount: 100,
        description: 'First transaction',
      });
      const transaction2 = transactionService.createTransaction({
        amount: 200,
        description: 'Second transaction',
      });

      expect(transaction1.id).toBe('1');
      expect(transaction2.id).toBe('2');
    });
  });

  describe('getAllTransactions', () => {
    it('should return empty array when no transactions exist', () => {
      const transactions = transactionService.getAllTransactions();
      expect(transactions).toEqual([]);
    });

    it('should return all transactions', () => {
      const transaction1 = transactionService.createTransaction({
        amount: 100,
        description: 'First transaction',
      });
      const transaction2 = transactionService.createTransaction({
        amount: 200,
        description: 'Second transaction',
      });

      const transactions = transactionService.getAllTransactions();
      expect(transactions).toHaveLength(2);
      expect(transactions).toContain(transaction1);
      expect(transactions).toContain(transaction2);
    });

    it('should return a copy of transactions array', () => {
      transactionService.createTransaction({
        amount: 100,
        description: 'Test transaction',
      });

      const transactions1 = transactionService.getAllTransactions();
      const transactions2 = transactionService.getAllTransactions();

      expect(transactions1).not.toBe(transactions2); // Different array instances
      expect(transactions1).toEqual(transactions2); // Same content
    });
  });

  describe('getTransactionById', () => {
    it('should return transaction when found', () => {
      const transaction = transactionService.createTransaction({
        amount: 100,
        description: 'Test transaction',
      });

      const foundTransaction = transactionService.getTransactionById(transaction.id);
      expect(foundTransaction).toEqual(transaction);
    });

    it('should return undefined when transaction not found', () => {
      const foundTransaction = transactionService.getTransactionById('999');
      expect(foundTransaction).toBeUndefined();
    });
  });

  describe('validateTransaction', () => {
    it('should return empty array for valid transaction', () => {
      const validTransaction: CreateTransactionRequest = {
        amount: 100.50,
        description: 'Valid transaction',
      };

      const errors = transactionService.validateTransaction(validTransaction);
      expect(errors).toEqual([]);
    });

    it('should validate amount requirements', () => {
      const invalidAmounts = [
        { amount: 0, description: 'Test' },
        { amount: -10, description: 'Test' },
        { amount: 1000000, description: 'Test' },
        { amount: null as any, description: 'Test' },
        { amount: undefined as any, description: 'Test' },
        { amount: '100' as any, description: 'Test' },
      ];

      invalidAmounts.forEach((transaction, index) => {
        const errors = transactionService.validateTransaction(transaction);
        expect(errors.length).toBeGreaterThan(0);
        expect(errors.some(error => error.includes('Amount'))).toBe(true);
      });
    });

    it('should validate description requirements', () => {
      const invalidDescriptions = [
        { amount: 100, description: '' },
        { amount: 100, description: '   ' },
        { amount: 100, description: null as any },
        { amount: 100, description: undefined as any },
        { amount: 100, description: 123 as any },
        { amount: 100, description: 'a'.repeat(501) },
      ];

      invalidDescriptions.forEach((transaction, index) => {
        const errors = transactionService.validateTransaction(transaction);
        expect(errors.length).toBeGreaterThan(0);
        expect(errors.some(error => error.includes('Description'))).toBe(true);
      });
    });

    it('should validate maximum amount limit', () => {
      const maxAmountTransaction: CreateTransactionRequest = {
        amount: 999999.99,
        description: 'Valid transaction',
      };

      const errors = transactionService.validateTransaction(maxAmountTransaction);
      expect(errors).toEqual([]);

      const overLimitTransaction: CreateTransactionRequest = {
        amount: 1000000,
        description: 'Over limit transaction',
      };

      const overLimitErrors = transactionService.validateTransaction(overLimitTransaction);
      expect(overLimitErrors.length).toBeGreaterThan(0);
      expect(overLimitErrors.some(error => error.includes('exceed'))).toBe(true);
    });

    it('should return multiple errors for invalid transaction', () => {
      const invalidTransaction: CreateTransactionRequest = {
        amount: -10,
        description: '',
      };

      const errors = transactionService.validateTransaction(invalidTransaction);
      expect(errors.length).toBeGreaterThan(1);
    });
  });

  describe('reset', () => {
    it('should clear all transactions and reset ID counter', () => {
      transactionService.createTransaction({
        amount: 100,
        description: 'First transaction',
      });
      transactionService.createTransaction({
        amount: 200,
        description: 'Second transaction',
      });

      expect(transactionService.getAllTransactions()).toHaveLength(2);

      transactionService.reset();

      expect(transactionService.getAllTransactions()).toHaveLength(0);
      
      const newTransaction = transactionService.createTransaction({
        amount: 50,
        description: 'New transaction',
      });
      expect(newTransaction.id).toBe('1');
    });
  });
});

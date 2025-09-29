import { Transaction, CreateTransactionRequest } from './types';

class TransactionService {
  private transactions: Transaction[] = [];
  private nextId = 1;

  createTransaction(transactionData: CreateTransactionRequest): Transaction {
    const transaction: Transaction = {
      id: this.nextId.toString(),
      amount: transactionData.amount,
      description: transactionData.description,
      timestamp: new Date(),
    };

    this.transactions.push(transaction);
    this.nextId++;

    return transaction;
  }

  getAllTransactions(): Transaction[] {
    return [...this.transactions];
  }

  getTransactionById(id: string): Transaction | undefined {
    return this.transactions.find(transaction => transaction.id === id);
  }

  validateTransaction(transactionData: CreateTransactionRequest): string[] {
    const errors: string[] = [];

    if (!transactionData.amount || typeof transactionData.amount !== 'number') {
      errors.push('Amount is required and must be a number');
    } else if (transactionData.amount <= 0) {
      errors.push('Amount must be greater than 0');
    } else if (transactionData.amount > 999999.99) {
      errors.push('Amount cannot exceed $999,999.99');
    }

    if (!transactionData.description || typeof transactionData.description !== 'string') {
      errors.push('Description is required and must be a string');
    } else if (transactionData.description.trim().length === 0) {
      errors.push('Description cannot be empty');
    } else if (transactionData.description.length > 500) {
      errors.push('Description must be less than 500 characters');
    }

    return errors;
  }

  reset(): void {
    this.transactions = [];
    this.nextId = 1;
  }
}

export const transactionService = new TransactionService();

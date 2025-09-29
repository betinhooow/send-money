import { Request, Response } from 'express';
import { transactionService } from '../transactionService';
import { CreateTransactionRequest, ApiResponse } from '../types';

export const transactionController = {
  async getAllTransactions(req: Request, res: Response): Promise<void> {
    try {
      const transactions = transactionService.getAllTransactions();
      const response: ApiResponse<typeof transactions> = {
        success: true,
        data: transactions,
      };
      res.json(response);
    } catch (error) {
      const response: ApiResponse<null> = {
        success: false,
        error: 'Failed to retrieve transactions',
      };
      res.status(500).json(response);
    }
  },

  async createTransaction(req: Request, res: Response): Promise<void> {
    try {
      const transactionData: CreateTransactionRequest = req.body;

      const validationErrors = transactionService.validateTransaction(transactionData);
      if (validationErrors.length > 0) {
        const response: ApiResponse<null> = {
          success: false,
          error: validationErrors.join(', '),
        };
        res.status(400).json(response);
        return;
      }

      const transaction = transactionService.createTransaction(transactionData);
      const response: ApiResponse<typeof transaction> = {
        success: true,
        data: transaction,
      };
      res.status(201).json(response);
    } catch (error) {
      const response: ApiResponse<null> = {
        success: false,
        error: 'Failed to create transaction',
      };
      res.status(500).json(response);
    }
  },

  async getTransactionById(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const transaction = transactionService.getTransactionById(id);

      if (!transaction) {
        const response: ApiResponse<null> = {
          success: false,
          error: 'Transaction not found',
        };
        res.status(404).json(response);
        return;
      }

      const response: ApiResponse<typeof transaction> = {
        success: true,
        data: transaction,
      };
      res.json(response);
    } catch (error) {
      const response: ApiResponse<null> = {
        success: false,
        error: 'Failed to retrieve transaction',
      };
      res.status(500).json(response);
    }
  },
};

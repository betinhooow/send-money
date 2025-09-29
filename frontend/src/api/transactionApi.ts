import axios from 'axios';
import type { Transaction, CreateTransactionRequest, ApiResponse } from '../types';
import { config } from '../config';

const API_BASE_URL = config.apiUrl;

const api = axios.create({
  baseURL: `${API_BASE_URL}/api`,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const transactionApi = {
  async createTransaction(transactionData: CreateTransactionRequest): Promise<Transaction> {
    try {
      const response = await api.post<ApiResponse<Transaction>>('/transactions', transactionData);
      
      if (!response.data.success || !response.data.data) {
        throw new Error(response.data.error || 'Failed to create transaction');
      }
      
      return response.data.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const errorMessage = error.response?.data?.error || error.message;
        throw new Error(errorMessage);
      }
      throw error;
    }
  },

  async getAllTransactions(): Promise<Transaction[]> {
    try {
      const response = await api.get<ApiResponse<Transaction[]>>('/transactions');
      
      if (!response.data.success || !response.data.data) {
        throw new Error(response.data.error || 'Failed to fetch transactions');
      }
      
      return response.data.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const errorMessage = error.response?.data?.error || error.message;
        throw new Error(errorMessage);
      }
      throw error;
    }
  },

  async getTransactionById(id: string): Promise<Transaction> {
    try {
      const response = await api.get<ApiResponse<Transaction>>(`/transactions/${id}`);
      
      if (!response.data.success || !response.data.data) {
        throw new Error(response.data.error || 'Transaction not found');
      }
      
      return response.data.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const errorMessage = error.response?.data?.error || error.message;
        throw new Error(errorMessage);
      }
      throw error;
    }
  },
};

export interface Transaction {
  id: string;
  amount: number;
  description: string;
  timestamp: Date;
}

export interface CreateTransactionRequest {
  amount: number;
  description: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

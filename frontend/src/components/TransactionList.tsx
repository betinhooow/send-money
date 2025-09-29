import React, { useState, useEffect } from 'react';
import { transactionApi } from '../api/transactionApi';
import type { Transaction } from '../types';
import {
  TransactionList as StyledTransactionList,
  SectionTitle,
  TransactionCard,
  TransactionHeader,
  TransactionAmount,
  TransactionId,
  TransactionDescription,
  TransactionTimestamp,
  EmptyState,
  EmptyStateIcon,
  EmptyStateText,
  LoadingState,
  ErrorState,
} from './styled/TransactionList';

const TransactionList: React.FC = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>('');

  const fetchTransactions = async () => {
    try {
      setLoading(true);
      setError('');
      const fetchedTransactions = await transactionApi.getAllTransactions();
      setTransactions(fetchedTransactions);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch transactions');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  const formatAmount = (amount: number): string => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  const formatTimestamp = (timestamp: string): string => {
    return new Date(timestamp).toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };


  if (loading) {
    return (
      <StyledTransactionList>
        <SectionTitle>Recent Transactions</SectionTitle>
        <LoadingState>Loading transactions...</LoadingState>
      </StyledTransactionList>
    );
  }

  if (error) {
    return (
      <StyledTransactionList>
        <SectionTitle>Recent Transactions</SectionTitle>
        <ErrorState>{error}</ErrorState>
        <button onClick={fetchTransactions} style={{ 
          padding: '10px 20px', 
          backgroundColor: '#3498db', 
          color: 'white', 
          border: 'none', 
          borderRadius: '5px', 
          cursor: 'pointer' 
        }}>
          Retry
        </button>
      </StyledTransactionList>
    );
  }

  return (
    <StyledTransactionList>
      <SectionTitle>Recent Transactions</SectionTitle>
      
      {transactions.length === 0 ? (
        <EmptyState>
          <EmptyStateIcon>💰</EmptyStateIcon>
          <EmptyStateText>No transactions yet. Create your first transaction above!</EmptyStateText>
        </EmptyState>
      ) : (
        transactions.map((transaction) => (
          <TransactionCard key={transaction.id}>
            <TransactionHeader>
              <TransactionAmount>{formatAmount(transaction.amount)}</TransactionAmount>
              <TransactionId>ID: {transaction.id}</TransactionId>
            </TransactionHeader>
            <TransactionDescription>{transaction.description}</TransactionDescription>
            <TransactionTimestamp>
              Created: {formatTimestamp(transaction.timestamp)}
            </TransactionTimestamp>
          </TransactionCard>
        ))
      )}
    </StyledTransactionList>
  );
};

export default TransactionList;

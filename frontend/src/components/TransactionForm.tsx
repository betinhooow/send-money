import React, { useState } from 'react';
import { transactionApi } from '../api/transactionApi';
import type { Transaction } from '../types';
import {
  Form,
  FormGroup,
  Label,
  Input,
  TextArea,
  Button,
  ButtonGroup,
  ErrorMessage,
} from './styled/Form';

interface TransactionFormProps {
  onTransactionCreated: (transaction: Transaction) => void;
}

interface FormData {
  amount: string;
  description: string;
}

interface FormErrors {
  amount?: string;
  description?: string;
}

const TransactionForm: React.FC<TransactionFormProps> = ({ onTransactionCreated }) => {
  const [formData, setFormData] = useState<FormData>({
    amount: '',
    description: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string>('');

  const formatCurrency = (value: string): string => {
    const numericValue = value.replace(/[^0-9.]/g, '');
    if (!numericValue) return '';
    
    if (numericValue.endsWith('.')) {
      const number = parseFloat(numericValue.slice(0, -1));
      if (isNaN(number)) return '';
      
      if (number > 999999.99) {
        return '$999,999.99';
      }
      
      return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
      }).format(number) + '.';
    }
    
    const number = parseFloat(numericValue);
    if (isNaN(number)) return '';
    
    if (number > 999999.99) {
      return '$999,999.99';
    }
    
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    }).format(number);
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.amount.trim()) {
      newErrors.amount = 'Amount is required';
    } else {
      const amount = parseFloat(formData.amount.replace(/[$,]/g, ''));
      if (isNaN(amount) || amount <= 0) {
        newErrors.amount = 'Amount must be a positive number';
      } else if (amount > 999999.99) {
        newErrors.amount = 'Amount cannot exceed $999,999.99';
      }
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    } else if (formData.description.length > 500) {
      newErrors.description = 'Description must be less than 500 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleAmountKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    const newChar = e.key;
    
    if (newChar === 'Backspace' || newChar === 'Delete' || newChar === 'Tab' || newChar === 'Enter' || newChar === 'ArrowLeft' || newChar === 'ArrowRight') {
      return;
    }
    
    if (!/[0-9.]/.test(newChar)) {
      e.preventDefault();
      return;
    }
    
    const currentValue = e.currentTarget.value.replace(/[^0-9.]/g, '');
    
    if (newChar === '.' && currentValue.includes('.')) {
      e.preventDefault();
      return;
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    
    if (name === 'amount') {
      const numericValue = value.replace(/[^0-9.]/g, '');
      
      if (numericValue) {
        const number = parseFloat(numericValue);
        
        if (!isNaN(number) && number > 999999.99) {
          return;
        }
      }
      
      const formattedValue = formatCurrency(value);
      setFormData(prev => ({
        ...prev,
        [name]: formattedValue,
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value,
      }));
    }

    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({
        ...prev,
        [name]: undefined,
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const transactionData = {
        amount: parseFloat(formData.amount.replace(/[$,]/g, '')),
        description: formData.description.trim(),
      };

      const newTransaction = await transactionApi.createTransaction(transactionData);
      onTransactionCreated(newTransaction);

      setFormData({
        amount: '',
        description: '',
      });
      setErrors({});
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'Failed to create transaction');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData({
      amount: '',
      description: '',
    });
    setErrors({});
    setSubmitError('');
  };

  return (
    <Form onSubmit={handleSubmit}>
      <FormGroup>
        <Label htmlFor="amount">Transaction Amount *</Label>
        <Input
          type="text"
          id="amount"
          name="amount"
          value={formData.amount}
          onChange={handleInputChange}
          onKeyPress={handleAmountKeyPress}
          placeholder="Enter amount (e.g., $100.50)"
          maxLength={12}
          hasError={!!errors.amount}
          disabled={isSubmitting}
        />
        {errors.amount && <ErrorMessage>{errors.amount}</ErrorMessage>}
        <div style={{ fontSize: '0.875rem', color: '#7f8c8d', marginTop: '5px' }}>
          Maximum amount: $999,999.99
        </div>
      </FormGroup>

      <FormGroup>
        <Label htmlFor="description">Transaction Description *</Label>
        <TextArea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleInputChange}
          placeholder="Enter a description for this transaction"
          maxLength={500}
          hasError={!!errors.description}
          disabled={isSubmitting}
        />
        {errors.description && <ErrorMessage>{errors.description}</ErrorMessage>}
        <div style={{ fontSize: '0.875rem', color: '#7f8c8d', marginTop: '5px' }}>
          {formData.description.length}/500 characters
        </div>
      </FormGroup>

      {submitError && <ErrorMessage style={{ marginBottom: '15px' }}>{submitError}</ErrorMessage>}

      <ButtonGroup>
        <Button type="button" variant="secondary" onClick={handleReset} disabled={isSubmitting}>
          Reset
        </Button>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Creating...' : 'Create Transaction'}
        </Button>
      </ButtonGroup>
    </Form>
  );
};

export default TransactionForm;

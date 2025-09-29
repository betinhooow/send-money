import request from 'supertest';
import express from 'express';
import routes from '../routes';
import { transactionService } from '../transactionService';

const app = express();
app.use(express.json());
app.use('/api', routes);

describe('API Routes', () => {
  beforeEach(() => {
    transactionService.reset();
  });

  describe('POST /api/transactions', () => {
    it('should create a new transaction with valid data', async () => {
      const transactionData = {
        amount: 100.50,
        description: 'Test transaction',
      };

      const response = await request(app)
        .post('/api/transactions')
        .send(transactionData)
        .expect(201);

      expect(response.body.success).toBe(true);
      expect(response.body.data).toMatchObject({
        amount: 100.50,
        description: 'Test transaction',
      });
      expect(response.body.data.id).toBeDefined();
      expect(response.body.data.timestamp).toBeDefined();
    });

    it('should return 400 for invalid amount', async () => {
      const invalidData = {
        amount: -10,
        description: 'Test transaction',
      };

      const response = await request(app)
        .post('/api/transactions')
        .send(invalidData)
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toContain('Amount must be greater than 0');
    });

    it('should return 400 for missing description', async () => {
      const invalidData = {
        amount: 100,
        description: '',
      };

      const response = await request(app)
        .post('/api/transactions')
        .send(invalidData)
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toContain('Description');
    });

    it('should return 400 for missing amount', async () => {
      const invalidData = {
        description: 'Test transaction',
      };

      const response = await request(app)
        .post('/api/transactions')
        .send(invalidData)
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toContain('Amount');
    });
  });

  describe('GET /api/transactions', () => {
    it('should return empty array when no transactions exist', async () => {
      const response = await request(app)
        .get('/api/transactions')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data).toEqual([]);
    });

    it('should return all transactions', async () => {
      // Create some transactions
      await request(app)
        .post('/api/transactions')
        .send({ amount: 100, description: 'First transaction' });

      await request(app)
        .post('/api/transactions')
        .send({ amount: 200, description: 'Second transaction' });

      const response = await request(app)
        .get('/api/transactions')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data).toHaveLength(2);
    });
  });

  describe('GET /api/transactions/:id', () => {
    it('should return transaction when found', async () => {
      // Create a transaction first
      const createResponse = await request(app)
        .post('/api/transactions')
        .send({ amount: 100, description: 'Test transaction' });

      const transactionId = createResponse.body.data.id;

      const response = await request(app)
        .get(`/api/transactions/${transactionId}`)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.id).toBe(transactionId);
    });

    it('should return 404 when transaction not found', async () => {
      const response = await request(app)
        .get('/api/transactions/999')
        .expect(404);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toBe('Transaction not found');
    });
  });
});

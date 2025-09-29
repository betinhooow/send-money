import { Router } from 'express';
import { transactionController } from './controllers/transactionController';

const router = Router();

router.get('/transactions', transactionController.getAllTransactions);
router.post('/transactions', transactionController.createTransaction);
router.get('/transactions/:id', transactionController.getTransactionById);

export default router;

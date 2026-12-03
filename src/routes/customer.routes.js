import express from 'express';

import {
    getCustomers,
    getCustomerById,
    createCustomer,
    updateCustomer,
    patchCustomer,
    deleteCustomer
} from '../controller/customer.controller.js';

import { authenticateToken } from '../middleware/auth.middleware.js';

const router = express.Router();

// Authentification obligatoire
router.use(authenticateToken);

router.get('/', getCustomers);
router.get('/:id', getCustomerById);

router.post('/', createCustomer);

router.put('/:id', updateCustomer);
router.patch('/:id', patchCustomer);

router.delete('/:id', deleteCustomer);

export default router;
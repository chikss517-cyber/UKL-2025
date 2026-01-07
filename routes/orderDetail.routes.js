import express from 'express';
import {

    getOrders,
    deleteOrder,
    addOrder,
    updateOrder,
    getOrder
} from '../controller/orderDetail.controller.js';
import { authenticateToken, authorizeAdminOrKasir } from '../middlewares/auth.middleware.js';
const router = express.Router();

router.get('/:id', authenticateToken, authorizeAdminOrKasir, getOrder);
router.get('/', authenticateToken, authorizeAdminOrKasir, getOrders);
router.post('/', authenticateToken, authorizeAdminOrKasir, addOrder);
router.put('/:id', authenticateToken, authorizeAdminOrKasir, updateOrder);
router.delete('/:id', authenticateToken, authorizeAdminOrKasir, deleteOrder);

export default router;
import express from 'express';
import {
    getKasirs,
    getKasir,
    addKasir,
    updateKasir,
    deleteKasir
} from '../controller/kasir.controller.js';
import { authenticateToken, authorizeAdminOrKasir } from '../middlewares/auth.middleware.js';

const router = express.Router();

router.get('/', getKasirs);
router.get('/:id', getKasir);
router.post('/', authenticateToken, authorizeAdminOrKasir, addKasir);
router.put('/:id', authenticateToken, authorizeAdminOrKasir, updateKasir);
router.delete('/:id', authenticateToken, authorizeAdminOrKasir, deleteKasir);

export default router;
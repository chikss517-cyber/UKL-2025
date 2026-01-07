import express from 'express';
import {
    getMenus,
    getMenuItem,
    addMenuItem,
    updateMenuItem,
    deleteMenuItem,
    getMenuItemBasic,
    seedMenu
} from '../controller/menu.controller.js';

import { authenticateToken, authorizeAdminOrKasir } from '../middlewares/auth.middleware.js';
import { upload } from '../middlewares/upload.middleware.js';

const router = express.Router();
router.get('/all', getMenus);
router.get('/:id', getMenuItem);
router.post('/', authenticateToken, authorizeAdminOrKasir, upload.single('image'), addMenuItem);
router.put('/:id', authenticateToken, authorizeAdminOrKasir, upload.single('image'), updateMenuItem);
router.delete('/:id', authenticateToken, authorizeAdminOrKasir, deleteMenuItem);
router.get('/item', getMenuItemBasic);
router.post('/seed', seedMenu);

export default router;
import { Router } from 'express';
import { sync, list } from '../controllers/product.controler.js';

const router = Router();

router.post('/products/sync', sync);
router.get('/products', list);

export { router };
import express from 'express';
import { StoreController } from '../controllers/storeController.js';

const router = express.Router();

// 1. External API Seed (Initial Population)
// URL: POST http://localhost:3000/api/stores/seed
router.post('/seed', StoreController.seed);

// 2. Standard CRUD
router.get('/', StoreController.getAllStores);              // GET ALL
router.post('/', StoreController.createStore);              // CREATE NEW
router.get('/:id', StoreController.getStore);               // GET ONE
router.put('/:id', StoreController.updateStore);            // UPDATE
router.delete('/:id', StoreController.deleteStore);         // DELETE

export default router;
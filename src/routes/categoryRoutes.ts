import express from 'express';
import { createCategory, getCategories } from '../controllers/categoryController.ts';

const router = express.Router();

// 1. Route for adding a new category (POST request)
// Endpoint: http://localhost:5000/api/categories/add
router.post('/add', createCategory);

// 2. Route for getting all categories (GET request)
// Endpoint: http://localhost:5000/api/categories
router.get('/', getCategories);

export default router;
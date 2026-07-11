import type { Request, Response } from 'express';
import Category from '../modules/Category.ts';

// 1. New Category Add Kora (POST)
// createCategory ফাংশনের ভেতরের অংশ:
export const createCategory = async (req: Request, res: Response): Promise<void> => {
    try {
        // layout রিসিভ করা হচ্ছে
        const { name, slug, description, parentId, layout } = req.body; 

        if (!name) {
            res.status(400).json({ message: 'Category name is required' });
            return;
        }

        const finalSlug = slug 
            ? slug.toLowerCase().trim().replace(/\s+/g, '-') 
            : name.trim().replace(/\s+/g, '-');

        const existingCategory = await Category.findOne({ slug: finalSlug });
        if (existingCategory) {
            res.status(400).json({ message: 'Category already exists!' });
            return;
        }

        const newCategory = new Category({ 
            name, 
            slug: finalSlug, 
            description,
            parentId: parentId || null,
            layout: layout || 'grid' // ডিজাইন সেভ করা হচ্ছে
        });
        await newCategory.save();

        res.status(201).json({ success: true, message: 'Category added successfully!', category: newCategory });
    } catch (error: any) {
        res.status(500).json({ success: false, message: error.message });
    }
};
// 2. Sob Category Get Kora (GET)
export const getCategories = async (req: Request, res: Response): Promise<void> => {
    try {
        // Notun category gulo upore dekhanor jonno sort({ createdAt: -1 }) deya hoyeche
        const categories = await Category.find().sort({ createdAt: -1 });
        res.status(200).json({ success: true, categories });
    } catch (error: any) {
        res.status(500).json({ success: false, message: error.message });
    }
};
import mongoose, { Schema, Document } from 'mongoose';

export interface ICategory extends Document {
    name: string;
    slug: string;
    description?: string;
    parentId?: mongoose.Types.ObjectId | null;
    layout: string; 
    createdAt: Date;
}

const CategorySchema: Schema = new Schema({
    name: { type: String, required: [true, 'Category name is required'], unique: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true },
    description: { type: String, trim: true },
    parentId: { type: Schema.Types.ObjectId, ref: 'Category', default: null },
    // enum সরিয়ে ডিফল্ট 'layout-1' করে দেওয়া হলো
    layout: { type: String, default: 'layout-1' } 
}, { timestamps: true });

export default mongoose.model<ICategory>('Category', CategorySchema);
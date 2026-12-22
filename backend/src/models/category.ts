import { Schema, model, InferSchemaType } from 'mongoose';
import { config } from '../config/index.js';

const categorySchema = new Schema(
    {
        name:         { type: String, required: true, unique: true, trim: true},
        decayMinutes: { type: Number, required: true, min: 1, max: config.alerts.maxLifetimeMinutes },
        icon:         { type: String, required: true },
        isActive:     { type: Boolean, default: true },
        sortOrder:    { type: Number, default: 0 }
    },
    { timestamps: true }
);

export type Category = InferSchemaType<typeof categorySchema>;
export const CategoryModel = model('Category', categorySchema);
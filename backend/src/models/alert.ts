import { Schema, model, InferSchemaType } from 'mongoose';

const alertSchema = new Schema(
    {
        userId:      { type: Schema.Types.ObjectId, ref: 'User', required: true },
        categoryId:  { type: Schema.Types.ObjectId, ref: 'Category', required: true },
        description: { type: String, trim: true, maxlength: 1000 },
        photoUrl:    { type: String },
        location: {
            type:        { type: String, enum: ['Point'], default: 'Point'},
            coordinates: {
                type: [Number],
                required: true,
                validate: {
                    validator: (c: number[]) =>
                        c.length === 2 &&
                        c.every(Number.isFinite) &&
                        c[0] >= -180 && c[0] <= 180 &&
                        c[1] >= -90 && c[1] <= 90,
                    message: 'coordinates must be [long, lat]'
                }
            }
        },
        status:      { type: String, enum: ['active', 'lingering'], default: 'active'},
        decayReason: { type: String, enum: ['expired', 'burned']},
        expiresAt:   { type: Date, required: true },
        decayedAt:   { type: Date },
        purgeAt:     { type: Date },
        upvotes:     { type: Number, default: 0, min: 0 },
        downvotes:   { type: Number, default: 0, min: 0 },
        checkRound:  { type: Number, default: 0 }
    },
    {
        timestamps: true
    }
);

alertSchema.index({ location: '2dsphere' });
alertSchema.index({ purgeAt: 1}, { expireAfterSeconds: 0 });
alertSchema.index({ status: 1, expiresAt: 1 });

export type Alert = InferSchemaType<typeof alertSchema>;
export const AlertModel = model('Alert', alertSchema);
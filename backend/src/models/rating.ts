import { Schema, model, InferSchemaType } from 'mongoose';

const ratingSchema = new Schema(
    {
        alertId: { type: Schema.Types.ObjectId, ref: 'Alert', required: true },
        userId:  { type: Schema.Types.ObjectId, ref: 'User', required: true },
        value:   { type: Number, enum: [1, -1], required: true },
    },
    { timestamps: true }
);

// Prevent one user from spamming ratings on the same alert
ratingSchema.index({ alertId: 1, userId: 1 }, { unique: true });

export type Rating = InferSchemaType<typeof ratingSchema>;
export const RatingModel = model('Rating', ratingSchema);
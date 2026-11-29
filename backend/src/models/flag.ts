import { Schema, model, InferSchemaType } from 'mongoose';

const flagSchema = new Schema(
    {
        alertId:        { type: Schema.Types.ObjectId, ref: 'Alert', required: true },
        flaggedBy:      { type: Schema.Types.ObjectId, ref: 'User', required: true },
        reason: {
            type: String,
            enum: [
                'fake',
                'wrong_location',
                'duplicate',
                'spam',
                'inappropriate',
                'privacy',
                'other'
            ],
            required: true
        },
        description:    { type: String, maxlength: 500, trim: true },
        status:         { type: String, enum: ['open', 'resolved'], default: 'open' },
        action:         { type: String, enum: ['removed', 'dismissed'] },
        resolutionNote: { type: String, maxlength: 500, trim: true },
        resolvedBy:     { type: Schema.Types.ObjectId, ref: 'User' },
        resolvedAt:     { type: Date }
    },
    { timestamps: true}
);

// Prevent one user from spamming report on the same alert
flagSchema.index({ alertId: 1, flaggedBy: 1 }, { unique: true });
// Make the oldest reports appear first for admins to address
flagSchema.index({ status: 1, createdAt: 1 });

flagSchema.pre('validate', function () {
    if (this.reason === 'other' && !this.description) {
        throw new Error('Description required when reason is "other"');
    }
});

export type Flag = InferSchemaType<typeof flagSchema>;
export const FlagModel = model('Flag', flagSchema);
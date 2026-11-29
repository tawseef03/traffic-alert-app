import { Schema, model, InferSchemaType } from 'mongoose';

const stillThereCheckSchema = new Schema(
    {
        alertId: { type: Schema.Types.ObjectId, ref: 'Alert', required: true },
        userId:  { type: Schema.Types.ObjectId, ref: 'User', required: true },
        round:   { type: Number, required: true },
        answer:  { type: Boolean, required: true }
    },
    { timestamps: true }
);

stillThereCheckSchema.index({ alertId: 1, userId: 1, round: 1 }, { unique: true });
stillThereCheckSchema.index({ alertId: 1, round: 1, answer: 1 });

export type StillThereCheck = InferSchemaType<typeof stillThereCheckSchema>;
export const StillThereCheckModel = model('StillThereCheck', stillThereCheckSchema);
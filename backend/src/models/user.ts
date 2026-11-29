import { Schema, model, InferSchemaType } from "mongoose";
import * as argon2 from 'argon2';

const userSchema = new Schema(
    {
        email:           { type: String, required: true, unique: true, lowercase: true, trim: true },
        emailVerifiedAt: { type: Date },
        phoneNumber:     { type: String, unique: true, sparse: true, match: /^\+8801[3-9]\d{8}$/ },
        phoneVerifiedAt: { type: Date },
        passwordHash:    { type: String, select: false },
        googleId:        { type: String, unique: true, sparse: true },
        appleId:         { type: String, unique: true, sparse: true },
        displayName:     { type: String, required: true, trim: true },
        points:          { type: Number, default: 0, min: 0 },
        role:            { type: String, enum: ['user', 'admin'], default: 'user' }
    },
    { 
        timestamps: true,
        methods: {
            verifyPassword(password: string) {
                return argon2.verify(this.passwordHash!, password);
            }
        }
    }
);

userSchema.pre('validate', function () {
    if (!this.googleId && !this.appleId && !this.passwordHash) {
        throw new Error('User needs Google, Apple, or a password.');
    }
});

userSchema.pre('save', async function () {
    if (!this.isModified('passwordHash') || !this.passwordHash) return;
    this.passwordHash = await argon2.hash(this.passwordHash);
});

// userSchema.methods.verifyPassword = function (password: string) {
//     return argon2.verify(this.passwordHash!, password);
// };

export type User = InferSchemaType<typeof userSchema>;
export const UserModel = model('User', userSchema);
import { z } from 'zod';

const email = z.string().trim().toLowerCase().pipe(z.email());
const newPassword = z.string().min(8).max(128);

export const bdPhone = z
    .string()
    .regex(/^01[3-9]\d{8}$/, 'Enter an 11-digit number starting with 01')
    .transform((s) => '+88' + s); // stored as +8801XXXXXXXXX

export const registerSchema = z.object({
    email:       email,
    password:    newPassword,
    displayName: z.string().trim().min(3).max(40),
});

export const loginSchema = z.object({
    email:    email,
    password: z.string().min(1).max(128),
});

export const googleAuthSchema = z.object({
    idToken: z.string().min(1),
});

export const appleAuthSchema = z.object({
    idToken:     z.string().min(1),
    displayName: z.string().trim().min(3).max(40).optional(),
});

export const verifyEmailSchema = z.object({
    token: z.string().min(1),
});

export const resendVerificationSchema = z.object({
    email: email,
});

export const requestOtpSchema = z.object({
    phoneNumber: bdPhone,
});

export const verifyPhoneSchema = z.object({
    phoneNumber: bdPhone,
    otp:         z.string().regex(/^\d{6}$/, 'OTP must be 6 digits'),
});

export const forgotPasswordSchema = z.object({
    email: email,
});

export const resetPasswordSchema = z.object({
    token:       z.string().min(1),
    newPassword: newPassword,
});

export const changePasswordSchema = z.object({
    currentPassword: z.string().min(1).max(128),
    newPassword:     newPassword,
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type GoogleAuthInput = z.infer<typeof googleAuthSchema>;
export type AppleAuthInput = z.infer<typeof appleAuthSchema>;
export type VerifyEmailInput = z.infer<typeof verifyEmailSchema>;
export type ResendVerificationInput = z.infer<typeof resendVerificationSchema>;
export type RequestOtpInput = z.infer<typeof requestOtpSchema>;
export type VerifyPhoneInput = z.infer<typeof verifyPhoneSchema>;
export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>;
export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;
export type ChangePasswordInput = z.infer<typeof changePasswordSchema>;
export async function sendVerificationEmail(to: string, link: string): Promise<void> {
    console.log(`[email] Verify email → ${to}\n        ${link}`);
}

export async function sendPasswordResetEmail(to: string, link: string): Promise<void> {
    console.log(`[email] Password reset → ${to}\n        ${link}`);
}
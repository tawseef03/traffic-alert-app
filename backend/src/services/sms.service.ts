export async function sendOtp(phoneNumber: string, otp: string): Promise<void> {
    console.log(`[sms] OTP → ${phoneNumber}: ${otp}`);
}
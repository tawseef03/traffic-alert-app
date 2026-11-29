import 'dotenv/config';
import settings from './settings.json';

function requireEnv(key: string): string {
    const value = process.env[key];
    if (!value) throw new Error(`Missing env variable: ${key}`);
    return value;
}

export const config = {
  ...settings,
  port: Number(process.env.PORT ?? 4000),
  mongoUri: requireEnv('MONGO_URI'),
  jwtSecret: requireEnv('JWT_SECRET'),
};
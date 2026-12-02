import dotenv from 'dotenv';
import { z } from 'zod';

// Single place where environment variables are read and validated.
// Locally they come from backend/.env; in Docker from docker-compose.
dotenv.config();

const schema = z.object({
    NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
    PORT: z.coerce.number().int().positive().default(5000),
    MONGO_URI: z.string().min(1, 'MONGO_URI is required'),
    JWT_SECRET: z.string().optional(),
    PHOTON_URL: z.string().url().optional(),
    OVERPASS_URL: z.string().url().optional(),
});

const parsed = schema.safeParse(process.env);
if (!parsed.success) {
    console.error('❌ Invalid environment configuration:');
    for (const issue of parsed.error.issues) {
        console.error(`   ${issue.path.join('.')}: ${issue.message}`);
    }
    process.exit(1);
}

const raw = parsed.data;

// A guessable signing key would let anyone forge login tokens, so production refuses to start without one
if (raw.NODE_ENV === 'production' && (!raw.JWT_SECRET || raw.JWT_SECRET.length < 32)) {
    console.error('❌ JWT_SECRET must be set to at least 32 characters in production');
    process.exit(1);
}

export const env = {
    ...raw,
    // Development keeps the old default so existing local logins stay valid
    JWT_SECRET: raw.JWT_SECRET || 'secret',
    isProduction: raw.NODE_ENV === 'production',
};

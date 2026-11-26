import { config } from 'dotenv';

config();

const getEnv = (key: keyof NodeJS.ProcessEnv): string => {
	const value = process.env[key];

	if (!value) {
		throw new Error(`Missing required environment variable: ${key}`);
	}

	return value;
};

const env = {
	DATABASE_URL: getEnv('DATABASE_URL'),
	APP_PORT: getEnv('APP_PORT'),
	JWT_SECRET: getEnv('JWT_SECRET'),
	NODE_ENV: getEnv('NODE_ENV'),
};

export default env;

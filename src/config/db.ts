import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../generated/prisma/client';
import env from '../config/env';

const adapter = new PrismaPg({ connectionString: env.DATABASE_URL });

const prisma = new PrismaClient({
	adapter: adapter,
	log: env.NODE_ENV === "development" ? [ "query", "error", "warn"] : ["error"]
});

const connectDB = async () => {
	try {
		await prisma.$connect();
		await prisma.$queryRaw`SELECT 1`;
		console.log('DB connect success full');
	} catch (error) {
		console.error(`Database connection error:`, error);
		process.exit(1);
	}
}

const disconnectDB = async () => {
	await prisma.$disconnect();
}

export { prisma, connectDB, disconnectDB };

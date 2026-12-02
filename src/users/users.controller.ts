import type { NextFunction, Request, Response } from 'express';
import { Prisma } from '../generated/prisma/client';
import { prisma } from '../config/db';

type UserParams = Record<string, string>;

interface UserDto {
	UUID: string;
	email: string;
	name: string | null;
	createdAt: Date;
	updatedAt: Date;
}

interface ErrorResponse {
	error: string;
}

type ApiResponse<T> = { data: T } | ErrorResponse;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const uuidPattern =
	/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

function isRecord(value: unknown): value is Record<string, unknown> {
	return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isPrismaError(error: unknown, code: string): boolean {
	return (
		error instanceof Prisma.PrismaClientKnownRequestError &&
		error.code === code
	);
}

function parseCreateBody(
	body: unknown
): { email: string; name?: string | null } | null {
	if (
		!isRecord(body) ||
		Object.keys(body).some((key) => key !== 'email' && key !== 'name') ||
		typeof body.email !== 'string'
	) {
		return null;
	}

	const email = body.email.trim().toLowerCase();
	if (!emailPattern.test(email)) {
		return null;
	}

	if (
		body.name !== undefined &&
		body.name !== null &&
		typeof body.name !== 'string'
	) {
		return null;
	}

	return {
		email,
		...(body.name !== undefined
			? { name: typeof body.name === 'string' ? body.name.trim() : null }
			: {}),
	};
}

function parseUpdateBody(
	body: unknown
): { email?: string; name?: string | null } | null {
	if (
		!isRecord(body) ||
		Object.keys(body).length === 0 ||
		Object.keys(body).some((key) => key !== 'email' && key !== 'name')
	) {
		return null;
	}

	const update: { email?: string; name?: string | null } = {};
	if ('email' in body) {
		if (typeof body.email !== 'string') {
			return null;
		}

		const email = body.email.trim().toLowerCase();
		if (!emailPattern.test(email)) {
			return null;
		}
		update.email = email;
	}

	if ('name' in body) {
		if (body.name !== null && typeof body.name !== 'string') {
			return null;
		}
		update.name = typeof body.name === 'string' ? body.name.trim() : null;
	}

	return update;
}

function validateUuid<T>(
	uuid: string,
	res: Response<ApiResponse<T>>
): boolean {
	if (uuidPattern.test(uuid)) {
		return true;
	}
	res.status(400).json({ error: 'Invalid user UUID' });
	return false;
}

export async function createUser(
	req: Request<UserParams, ApiResponse<UserDto>, unknown>,
	res: Response<ApiResponse<UserDto>>,
	next: NextFunction
): Promise<void> {
	const input = parseCreateBody(req.body);
	if (!input) {
		res.status(400).json({ error: 'A valid email and optional name are required' });
		return;
	}

	try {
		const user = await prisma.user.create({ data: input });
		res.status(201).json({ data: user });
	} catch (error: unknown) {
		if (isPrismaError(error, 'P2002')) {
			res.status(409).json({ error: 'An account with this email already exists' });
			return;
		}
		next(error);
	}
}

export async function listUsers(
	_req: Request<UserParams, ApiResponse<UserDto[]>, unknown>,
	res: Response<ApiResponse<UserDto[]>>,
	next: NextFunction
): Promise<void> {
	try {
		const users = await prisma.user.findMany({ orderBy: { createdAt: 'desc' } });
		res.json({ data: users });
	} catch (error: unknown) {
		next(error);
	}
}

export async function getUser(
	req: Request<UserParams, ApiResponse<UserDto>, unknown>,
	res: Response<ApiResponse<UserDto>>,
	next: NextFunction
): Promise<void> {
	const { uuid } = req.params;
	if (!validateUuid(uuid, res)) {
		return;
	}

	try {
		const user = await prisma.user.findUnique({ where: { UUID: uuid } });
		if (!user) {
			res.status(404).json({ error: 'User not found' });
			return;
		}
		res.json({ data: user });
	} catch (error: unknown) {
		next(error);
	}
}

export async function updateUser(
	req: Request<UserParams, ApiResponse<UserDto>, unknown>,
	res: Response<ApiResponse<UserDto>>,
	next: NextFunction
): Promise<void> {
	const { uuid } = req.params;
	if (!validateUuid(uuid, res)) {
		return;
	}

	const input = parseUpdateBody(req.body);
	if (!input) {
		res.status(400).json({ error: 'Provide a valid email and/or name to update' });
		return;
	}

	try {
		const user = await prisma.user.update({
			where: { UUID: uuid },
			data: input,
		});
		res.json({ data: user });
	} catch (error: unknown) {
		if (isPrismaError(error, 'P2002')) {
			res.status(409).json({ error: 'An account with this email already exists' });
			return;
		}
		if (isPrismaError(error, 'P2025')) {
			res.status(404).json({ error: 'User not found' });
			return;
		}
		next(error);
	}
}

export async function deleteUser(
	req: Request<UserParams, ApiResponse<UserDto>, unknown>,
	res: Response<ApiResponse<UserDto>>,
	next: NextFunction
): Promise<void> {
	const { uuid } = req.params;
	if (!validateUuid(uuid, res)) {
		return;
	}

	try {
		const user = await prisma.user.delete({ where: { UUID: uuid } });
		res.json({ data: user });
	} catch (error: unknown) {
		if (isPrismaError(error, 'P2025')) {
			res.status(404).json({ error: 'User not found' });
			return;
		}
		next(error);
	}
}

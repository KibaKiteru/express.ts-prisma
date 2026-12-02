import JWT from 'jsonwebtoken';
import { prisma } from '../config/db';
import env from '../config/env';

export interface Iuser {
	uuid: string;
	name?: string;
	password: string;
	username: string;
}

class AuthenticateService {

	/**
	 * generate JWT token
	 * @param payload
	 * @returns
	 */
	static generateJWT(payload: Object) {
		return JWT.sign(payload, env.JWT_SECRET, {
			expiresIn: 30 * 60,
			algorithm: 'HS256',
		});
	}

	/**
	 * verify JWT token is valid
	 *
	 * @param token
	 * @returns
	 */
	static verifyToken(token: string) {
		return JWT.verify(token, env.JWT_SECRET);
	}

	/**
	 * get user for authentication
	 *
	 * @param username
	 * @returns
	 */
	static async getUserForAuthenticate(
		username: string
	): Promise<Iuser | null> {
		try {
			const user = await prisma.user.findUnique({
				where: { UUID: username },
			});
			return user?.dataValues as Iuser | null;
		} catch (error) {
			return null;
		}
	}

	/**
	 * check if user exists on database
	 *
	 * @param username
	 * @returns
	 */
	static async checkUserExist(username: string): Promise<boolean> {
		const user = await UserModel.findOne({
			where: { username: username },
		});
		return !!user;
	}
}

export default AuthenticateService;

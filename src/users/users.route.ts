import { Router } from 'express';
import {
	createUser,
	deleteUser,
	getUser,
	listUsers,
	updateUser,
} from './users.controller';

const route = Router();

route.post('/', createUser);
route.get('/', listUsers);
route.get('/:uuid', getUser);
route.patch('/:uuid', updateUser);
route.delete('/:uuid', deleteUser);

export default route;

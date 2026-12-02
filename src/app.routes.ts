import type { ErrorRequestHandler, Request, Response } from 'express';
import app from './loader/express';
import userRoute from './users/users.route';

app.use('/users', userRoute);

app.get('/test', (req: Request, res: Response) => {
    res.json({ message: 'Welcome to the Express TypeScript API!' });
});

app.get('/', (req: Request, res: Response) => {
    res.send('Welcome to the Express TypeScript API!');
});

const apiErrorHandler: ErrorRequestHandler = (
	error: unknown,
	_req,
	res,
	_next
) => {
	console.error('Unhandled API error:', error);
	res.status(500).json({ error: 'Internal server error' });
};

app.use(apiErrorHandler);

export default app;

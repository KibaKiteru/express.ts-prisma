import { Request, Response } from 'express';
import app from '../loader/express';


app.get('/test', (req: Request, res: Response) => {
    res.json({ message: 'Welcome to the Express TypeScript API!' });
});

app.get('/', (req: Request, res: Response) => {
    res.send('Welcome to the Express TypeScript API!');
});

export default app;
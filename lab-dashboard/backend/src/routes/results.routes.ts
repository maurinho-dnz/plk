import { Router, Request, Response } from 'express';
import jwt from 'jsonwebtoken';

const router = Router();
const SECRET = process.env.JWT_SECRET || 'dev-secret-change';

function authMiddleware(req: Request, res: Response, next: Function) {
	const auth = req.headers.authorization as string | undefined;
	if (!auth) return res.status(401).send('No token');
	const token = auth.split(' ')[1];
	try {
		jwt.verify(token, SECRET);
		next();
	} catch (err) {
		res.status(401).send('Invalid token');
	}
}

const DEMO = [
	{ id: 1, date: '11/11/2025', time: '11:50', avg: 80.545 },
	{ id: 2, date: '11/11/2025', time: '11:51', avg: 81.332 },
	{ id: 3, date: '11/11/2025', time: '11:52', avg: 83.326 }
];

router.get('/', authMiddleware, (_req: Request, res: Response) => {
	res.json(DEMO);
});

router.get('/:id', authMiddleware, (req: Request, res: Response) => {
	const id = Number(req.params.id);
	const item = DEMO.find((d) => d.id === id);
	if (!item) return res.status(404).json({ message: 'Not found' });
	res.json(item);
});

// create/update/delete are no-ops in demo
router.post('/', authMiddleware, (req: Request, res: Response) => {
	res.status(201).json({ message: 'Created (demo)' });
});

router.put('/:id', authMiddleware, (req: Request, res: Response) => {
	res.json({ message: 'Updated (demo)' });
});

router.delete('/:id', authMiddleware, (req: Request, res: Response) => {
	res.json({ message: 'Deleted (demo)' });
});

export default router;
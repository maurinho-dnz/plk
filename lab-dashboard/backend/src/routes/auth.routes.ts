import { Router, Request, Response } from 'express';
import jwt from 'jsonwebtoken';

const router = Router();

const DEMO_USER = { username: 'admin', password: 'lab123' };
const SECRET = process.env.JWT_SECRET || 'dev-secret-change';

router.post('/login', (req: Request, res: Response) => {
	const { username, password } = req.body;
	if (username === DEMO_USER.username && password === DEMO_USER.password) {
		const token = jwt.sign({ username }, SECRET, { expiresIn: '8h' });
		return res.json({ token });
	}
	return res.status(401).json({ message: 'Invalid credentials' });
});

// Simple register placeholder (no persistence)
router.post('/register', (req: Request, res: Response) => {
	// In a real app you'd persist the user
	return res.status(201).json({ message: 'User registered (demo, not persisted)' });
});

router.get('/logout', (_req: Request, res: Response) => {
	return res.json({ message: 'Logged out (demo)' });
});

export default router;
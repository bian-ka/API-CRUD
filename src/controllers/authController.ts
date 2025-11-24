import { Request, Response } from 'express';
import { createUser, findUserByEmail } from '../models/authModel.js';

export async function register(req: Request, res: Response) {
	const { email, senha, username } = req.body;
	if (!email || !senha || !username) {
		return res.status(400).json({ message: 'Required information is missing.' });
	}

	try {
		await createUser({ email, senha, username });
		return res.status(201).json({ message: 'User created successfully.' });
	} catch (error) {
		return res.status(500).json({ message: 'Error creating user.', error });
	}
}

export async function login(req: Request, res: Response) {
	const { email, senha } = req.body;
	if (!email || !senha) {
		return res.status(400).json({ message: 'Required information is missing.' });
	}

	try {
		const user = await findUserByEmail(email);
		if (!user || user.senha !== senha) {
			return res.status(401).json({ message: 'Invalid credentials.' });
		}
		return res.status(200).json({
			user: { id: user.id, email: user.email, nome: user.username },
			token: null, //JWT will be implemented after
		});
	} catch (error) {
		return res.status(500).json({ message: 'Error logging in.', error });
	}
}

export async function verifyToken(req: Request, res: Response) {
	const { token } = req.body;
	if (!token) {
		return res.status(404).json({ message: 'Token not sent.' });
	}
	return res.sendStatus(204); //success, without content
}

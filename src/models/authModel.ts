import pool from '../db/config.js';

// isso saira daqui na próxima tarefa
interface User {
	id?: number;
	email: string;
	senha: string;
	username: string;
}

export async function createUser(user: User) {
	const connection = await pool.getConnection();
	try {
		await connection.beginTransaction();
		const sql = 'INSERT INTO users (email, senha, username) VALUES (?, ?, ?)';
		await connection.query(sql, [user.email, user.senha, user.username]);
		await connection.commit();
	} catch (error) {
		await connection.rollback();
		throw error;
	} finally {
		connection.release();
	}
}

export async function findUserByEmail(email: string): Promise<User | null> {
	const connection = await pool.getConnection();
	try {
		const sql = 'SELECT * FROM users WHERE email = ?';
		const [rows] = await connection.query(sql, [email]);
		return Array.isArray(rows) && rows.length > 0 ? (rows[0] as User) : null;
	} finally {
		connection.release();
	}
}

import pool from './config.js';

export async function query(sql: string, params?: any[]) {
	try {
		console.log('Running query:', sql, params ?? '');
		const [rows] = await pool.query(sql, params);
		return rows;
	} catch (error) {
		console.error('Error executing the query:', sql, params, error);
		throw error;
	}
}

export async function execute(sql: string, params?: any[]) {
	try {
		console.log('Running comand:', sql, params);
		const [result] = await pool.execute(sql, params);
		return result;
	} catch (error) {
		console.error('Error executing the comand:', sql, params, error);
		throw error;
	}
}

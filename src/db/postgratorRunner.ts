import 'dotenv/config';
import Postgrator from 'postgrator';
import mysql from 'mysql2/promise';
import path from 'path';
import { fileURLToPath } from 'url';

const mysqlUrl = process.env.MYSQL_URL;

const { hostname, port, username, password, pathname } = new URL(mysqlUrl!);

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function _do(postgrator: Postgrator) {
	const appliedMigrations = await postgrator.migrate('max');
	console.log('Migrations successfully applied:', appliedMigrations);
}

async function undo(postgrator: Postgrator) {
	const appliedMigrations = await postgrator.migrate('0');
	console.log('Migrations successfully reverted:', appliedMigrations);
}

async function setup() {
	const connection = await mysql.createConnection({
		host: hostname,
		port: Number(port),
		user: username,
		password: password,
		database: pathname.replace(/^\//, ''),
	});

	try {
		await connection.connect();

		const postgrator = new Postgrator({
			migrationPattern: __dirname + '/migrations/*.sql',
			driver: 'mysql',
			database: pathname.replace(/^\//, ''),
			schemaTable: 'schemaversion',
			execQuery: async (query) => {
				const [rows] = await connection.execute(query);
				return { rows: rows as any[] };
			},
			execSqlScript: async (query) => {
				await connection.execute(query);
			},
		});

		const command = process.argv[2] || 'do';

		switch (command) {
			case 'do':
				await _do(postgrator);
				break;
			case 'undo':
				await undo(postgrator);
				break;
		}
	} catch (error) {
		console.error('Error applying migrations:', error);
		process.exit(1);
	} finally {
		connection.end();
	}
}

setup();

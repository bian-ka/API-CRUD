import { query } from './helpers.js';

console.log('>>>>>testConnection.ts carregado');

async function testPool() {
	try {
		const result = await query('SELECT 1 AS test');
		console.log('Simple connection okay:', result);

		const promises = [];
		for (let i = 0; i < 10; i++) {
			promises.push(query('SELECT SLEEP(1), ? AS idx', [i]));
		}
		const results = await Promise.all(promises);
		console.log('Simultaneous tests okay:', results.length, 'connections');
	} catch (error) {
		console.error('Error testing pool:', error);
	} finally {
		process.exit(0);
	}
}

testPool();

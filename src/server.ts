import express, { Request, Response } from 'express';

const app = express();
const PORT = 3000;

app.get('/', (req: Request, res: Response) => {
	res.send('I love my cats and my husband');
});

app.listen(PORT, () => {
	console.log(`Server running on port: ${PORT}`);
});
export default app;

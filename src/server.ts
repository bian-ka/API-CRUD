import express, { Request, Response } from 'express';

const app = express();
const port = process.env.PORT;

app.get('/', (req: Request, res: Response) => {
	res.send('I love my cats and my husband');
});

app.listen(port, () => {
	console.log(`Server running on port: ${port}`);
});
export default app;

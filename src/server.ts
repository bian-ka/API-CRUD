import express, { Request, Response } from 'express';
import cors from 'cors';
import authRoutes from './routes/authRoutes.js';
import swaggerOptions from './swagger.config.js';
import swaggerJSDoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';

const app = express();
const port = process.env.PORT;
const swaggerSpec = swaggerJSDoc(swaggerOptions);

app.use(cors());
app.use(express.json());
app.use(authRoutes);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.listen(port, () => {
	console.log(`Server running on port: ${port}`);
});

export default app;

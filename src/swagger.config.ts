const swaggerOptions = {
	definition: {
		openapi: '3.0.0',
		info: {
			title: 'API CRUD',
			version: '1.0.0',
			description: 'API CRUD documentation',
		},
	},
	apis: ['./src/routes/*.ts', './src/controllers/*.ts'],
};

export default swaggerOptions;

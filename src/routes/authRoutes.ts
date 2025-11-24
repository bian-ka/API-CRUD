import { Router } from 'express';
import { login, register, verifyToken } from '../controllers/authController.js';

const router = Router();

/**
 * @swagger
 * /auth/v1/register:
 *   post:
 *     summary: Register a new user.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *               senha:
 *                 type: string
 *               username:
 *                 type: string
 *     responses:
 *       201:
 *         description: User created successfully.
 *       400:
 *         description: Required information is missing.
 *       500:
 *         description: Error creating user.
 */
router.post('/auth/v1/register', register);
/**
 * @swagger
 * /auth/v1/login:
 *   post:
 *     summary: User login.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *               senha:
 *                 type: string
 *     responses:
 *       200:
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 user:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: integer
 *                     email:
 *                       type: string
 *                     username:
 *                       type: string
 *                 token:
 *                   type: string
 *             examples:
 *                 exemploSucesso:
 *                   value:
 *                     user:
 *                       id: 1
 *                       email: "test@email.com"
 *                       username: "Name"
 *                     token: 123
 *       401:
 *         description: Invalid credentials.
 *       500:
 *         description: Error logging in.
 */
router.post('/auth/v1/login', login);
/**
 * @swagger
 * /auth/v1/verify:
 *   post:
 *     summary: Verify if token was sent.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               token:
 *                 type: string
 *                 description: JWT token to be verified.
 *     responses:
 *       204:
 *         description: Token received successfully.
 *       404:
 *         description: Token not sent.
 */
router.post('/auth/v1/verify', verifyToken);

export default router;

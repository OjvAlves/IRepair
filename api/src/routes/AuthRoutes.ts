import { Router } from 'express';
import { register, login, logout, me } from '../controllers/AuthController';
import { authMiddleware } from '../middlewares/authMiddleware';

const router = Router();

// Estas 3 rotas são públicas de propósito: ninguém tem cookie ainda quando
// está tentando se cadastrar, logar, ou "deslogar" (que só apaga o cookie).
router.post('/register', register);
router.post('/login', login);
router.post('/logout', logout);

// /me PRECISA do authMiddleware: só faz sentido perguntar "quem sou eu"
// se já existe um cookie válido para descobrir a resposta.
router.get('/me', authMiddleware, me);

export default router;

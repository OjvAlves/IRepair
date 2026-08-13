import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

// Estendemos o tipo Request do Express para poder pendurar o usuário
// autenticado nele (req.userId) e os Controllers acessarem depois.
declare global {
  namespace Express {
    interface Request {
      userId?: string;
    }
  }
}

// Este middleware roda ANTES das rotas protegidas. Ele:
// 1. Lê o cookie chamado "token" (setado no login)
// 2. Verifica se o JWT dentro dele é válido e não expirou
// 3. Se for válido, deixa a requisição seguir (chama next())
// 4. Se não for (sem cookie, token adulterado ou expirado), corta com 401
export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
  const token = req.cookies?.token;

  if (!token) {
    return res.status(401).json({ error: 'Não autenticado. Faça login para continuar.' });
  }

  try {
    const secret = process.env.JWT_SECRET as string;
    const payload = jwt.verify(token, secret) as { userId: string };
    req.userId = payload.userId;
    return next();
  } catch (error) {
    return res.status(401).json({ error: 'Sessão inválida ou expirada. Faça login novamente.' });
  }
};

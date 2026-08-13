import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import prisma from '../config/prismaClient';

const SALT_ROUNDS = 10;

// Configuração do cookie do token — centralizada aqui para não repetir em
// login/logout e correr o risco dos dois ficarem diferentes.
const COOKIE_OPTIONS = {
  httpOnly: true, // o JavaScript do front NUNCA consegue ler esse cookie (proteção contra XSS)
  secure: false, // em produção com HTTPS isso deveria ser "true"
  sameSite: 'lax' as const,
  maxAge: 24 * 60 * 60 * 1000, // 1 dia, em milissegundos — precisa bater com o expiresIn do JWT
};

export const register = async (req: Request, res: Response) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ error: 'Nome, email e senha são obrigatórios.' });
    }

    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return res.status(409).json({ error: 'Já existe um usuário com esse email.' });
    }

    // Nunca salvamos a senha original — o hash é uma via de mão única:
    // dá pra comparar "essa senha bate com esse hash?", mas não dá pra
    // reverter o hash de volta pra senha original.
    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

    const user = await prisma.user.create({
      data: { name, email, password: hashedPassword },
    });

    return res.status(201).json({ id: user.id, name: user.name, email: user.email });
  } catch (error) {
    return res.status(500).json({ error: 'Erro ao registrar usuário.' });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email e senha são obrigatórios.' });
    }

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      // Mensagem genérica de propósito: não revelamos se foi o email ou a
      // senha que errou, pra não ajudar quem está tentando adivinhar contas.
      return res.status(401).json({ error: 'Email ou senha inválidos.' });
    }

    const passwordMatches = await bcrypt.compare(password, user.password);
    if (!passwordMatches) {
      return res.status(401).json({ error: 'Email ou senha inválidos.' });
    }

    const secret = process.env.JWT_SECRET as string;
    const token = jwt.sign({ userId: user.id }, secret, { expiresIn: '1d' });

    res.cookie('token', token, COOKIE_OPTIONS);

    return res.status(200).json({ id: user.id, name: user.name, email: user.email });
  } catch (error) {
    return res.status(500).json({ error: 'Erro ao fazer login.' });
  }
};

export const logout = (_req: Request, res: Response) => {
  // clearCookie precisa receber as MESMAS opções (exceto maxAge) usadas ao
  // criar o cookie, ou o navegador não reconhece como o mesmo cookie e não remove.
  res.clearCookie('token', {
    httpOnly: COOKIE_OPTIONS.httpOnly,
    secure: COOKIE_OPTIONS.secure,
    sameSite: COOKIE_OPTIONS.sameSite,
  });
  return res.status(200).json({ message: 'Logout realizado com sucesso.' });
};

// Usada pelo front-end sempre que a página recarrega: como o React perde
// todo o estado em memória num F5, é assim que ele "descobre de novo" se
// o usuário continua logado (o cookie httpOnly persiste no navegador).
export const me = async (req: Request, res: Response) => {
  try {
    const user = await prisma.user.findUnique({ where: { id: req.userId } });
    if (!user) {
      return res.status(404).json({ error: 'Usuário não encontrado.' });
    }
    return res.status(200).json({ id: user.id, name: user.name, email: user.email });
  } catch (error) {
    return res.status(500).json({ error: 'Erro ao buscar usuário autenticado.' });
  }
};

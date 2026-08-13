// IMPORTANTE: isso precisa ser a primeira linha do arquivo. O PrismaClient é
// instanciado assim que 'config/prismaClient' é importado (dentro dos
// controllers), então o dotenv precisa carregar o .env ANTES de qualquer
// outro import, ou o DATABASE_URL/JWT_SECRET chegam undefined.
// (Esse foi exatamente o bug apontado no feedback da Semana 8.)
import 'dotenv/config';

import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';

import authRoutes from './routes/AuthRoutes';
import clientRoutes from './routes/ClientRoutes';
import serviceOrderRoutes from './routes/ServiceOrderRoutes';
import { authMiddleware } from './middlewares/authMiddleware';

const app = express();
const PORT = process.env.PORT || 3001;

// CORS precisa de duas coisas para deixar o cookie viajar entre front (porta
// 5173, o Vite) e back (porta 3001): a origin exata (não pode ser "*" quando
// se usa credentials) e credentials: true.
app.use(
  cors({
    origin: 'http://localhost:5173',
    credentials: true,
  })
);

app.use(express.json());
app.use(cookieParser());

// Rotas de autenticação: públicas (login precisa ser acessível sem estar logado).
app.use('/auth', authRoutes);

// Rotas de negócio: TODAS passam pelo authMiddleware antes de chegar no
// controller. Se o cookie não for válido, a requisição nunca chega em
// ClientController/ServiceOrderController — o middleware já devolve 401.
app.use('/clients', authMiddleware, clientRoutes);
app.use('/service-orders', authMiddleware, serviceOrderRoutes);

app.listen(PORT, () => {
  console.log(`iRepair API rodando na porta ${PORT}`);
});

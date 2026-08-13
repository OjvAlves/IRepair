import { PrismaClient } from '@prisma/client';

// Mesmo padrão Singleton usado na API de Tarefas: uma única instância do
// PrismaClient para toda a aplicação, evitando esgotar o pool de conexões do MySQL.
const prisma = new PrismaClient();

export default prisma;

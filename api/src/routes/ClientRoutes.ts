import { Router } from 'express';
import {
  createClient,
  getClients,
  getClientById,
  updateClient,
  deleteClient,
} from '../controllers/ClientController';

const router = Router();

// Nenhum authMiddleware aqui dentro do arquivo — ele é aplicado uma vez só,
// em bloco, no server.ts (app.use('/clients', authMiddleware, clientRoutes)).
// Assim garantimos que NENHUMA rota de negócio escapa da proteção por esquecimento.
router.post('/', createClient);
router.get('/', getClients);
router.get('/:id', getClientById);
router.put('/:id', updateClient);
router.delete('/:id', deleteClient);

export default router;

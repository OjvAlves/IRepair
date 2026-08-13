import { Router } from 'express';
import {
  createServiceOrder,
  getServiceOrders,
  getServiceOrderById,
  updateServiceOrder,
  deleteServiceOrder,
} from '../controllers/ServiceOrderController';

const router = Router();

router.post('/', createServiceOrder);
router.get('/', getServiceOrders);
router.get('/:id', getServiceOrderById);
router.put('/:id', updateServiceOrder);
router.delete('/:id', deleteServiceOrder);

export default router;

import { Request, Response } from 'express';
import prisma from '../config/prismaClient';

export const createServiceOrder = async (req: Request, res: Response) => {
  try {
    const { clientId, deviceModel, defect } = req.body;
    if (!clientId || !deviceModel || !defect) {
      return res.status(400).json({ error: 'clientId, deviceModel e defect são obrigatórios.' });
    }

    const clientExists = await prisma.client.findUnique({ where: { id: clientId } });
    if (!clientExists) {
      return res.status(400).json({ error: 'Cliente informado não existe.' });
    }

    const order = await prisma.serviceOrder.create({
      data: { clientId, deviceModel, defect, status: 'aberto' },
    });
    return res.status(201).json(order);
  } catch (error) {
    return res.status(500).json({ error: 'Erro ao criar ordem de serviço.' });
  }
};

export const getServiceOrders = async (_req: Request, res: Response) => {
  try {
    const orders = await prisma.serviceOrder.findMany();
    return res.status(200).json(orders);
  } catch (error) {
    return res.status(500).json({ error: 'Erro ao buscar ordens de serviço.' });
  }
};

export const getServiceOrderById = async (req: Request, res: Response) => {
  try {
    const order = await prisma.serviceOrder.findUnique({ where: { id: req.params.id } });
    if (!order) return res.status(404).json({ error: 'Ordem de serviço não encontrada.' });
    return res.status(200).json(order);
  } catch (error) {
    return res.status(500).json({ error: 'Erro ao buscar ordem de serviço.' });
  }
};

export const updateServiceOrder = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const existing = await prisma.serviceOrder.findUnique({ where: { id } });
    if (!existing) return res.status(404).json({ error: 'Ordem de serviço não encontrada.' });

    const { deviceModel, defect, status } = req.body;
    const order = await prisma.serviceOrder.update({
      where: { id },
      data: {
        ...(deviceModel !== undefined && { deviceModel }),
        ...(defect !== undefined && { defect }),
        ...(status !== undefined && { status }),
      },
    });
    return res.status(200).json(order);
  } catch (error) {
    return res.status(500).json({ error: 'Erro ao atualizar ordem de serviço.' });
  }
};

export const deleteServiceOrder = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const existing = await prisma.serviceOrder.findUnique({ where: { id } });
    if (!existing) return res.status(404).json({ error: 'Ordem de serviço não encontrada.' });

    await prisma.serviceOrder.delete({ where: { id } });
    return res.status(204).send();
  } catch (error) {
    return res.status(500).json({ error: 'Erro ao deletar ordem de serviço.' });
  }
};

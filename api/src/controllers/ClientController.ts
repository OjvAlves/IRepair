import { Request, Response } from 'express';
import prisma from '../config/prismaClient';

export const createClient = async (req: Request, res: Response) => {
  try {
    const { name, email, phone } = req.body;
    if (!name || !email || !phone) {
      return res.status(400).json({ error: 'Nome, email e telefone são obrigatórios.' });
    }
    const client = await prisma.client.create({ data: { name, email, phone } });
    return res.status(201).json(client);
  } catch (error) {
    return res.status(500).json({ error: 'Erro ao criar cliente.' });
  }
};

export const getClients = async (_req: Request, res: Response) => {
  try {
    const clients = await prisma.client.findMany();
    return res.status(200).json(clients);
  } catch (error) {
    return res.status(500).json({ error: 'Erro ao buscar clientes.' });
  }
};

export const getClientById = async (req: Request, res: Response) => {
  try {
    const client = await prisma.client.findUnique({ where: { id: req.params.id } });
    if (!client) return res.status(404).json({ error: 'Cliente não encontrado.' });
    return res.status(200).json(client);
  } catch (error) {
    return res.status(500).json({ error: 'Erro ao buscar cliente.' });
  }
};

export const updateClient = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const existing = await prisma.client.findUnique({ where: { id } });
    if (!existing) return res.status(404).json({ error: 'Cliente não encontrado.' });

    const { name, email, phone } = req.body;
    const client = await prisma.client.update({
      where: { id },
      data: {
        ...(name !== undefined && { name }),
        ...(email !== undefined && { email }),
        ...(phone !== undefined && { phone }),
      },
    });
    return res.status(200).json(client);
  } catch (error) {
    return res.status(500).json({ error: 'Erro ao atualizar cliente.' });
  }
};

export const deleteClient = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const existing = await prisma.client.findUnique({ where: { id } });
    if (!existing) return res.status(404).json({ error: 'Cliente não encontrado.' });

    await prisma.client.delete({ where: { id } });
    return res.status(204).send();
  } catch (error) {
    return res.status(500).json({ error: 'Erro ao deletar cliente.' });
  }
};

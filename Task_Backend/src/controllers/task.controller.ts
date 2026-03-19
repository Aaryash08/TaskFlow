import { Response } from "express";
import { prisma } from "../utils/prisma";
import { AuthRequest } from "../types/temp";

export const createTask = async (req: AuthRequest, res: Response) => {
  const task = await prisma.task.create({
    data: {
      title: req.body.title,
      userId: req.user!.userId,
    },
  });

  res.status(201).json(task);
};

export const getTasks = async (req: AuthRequest, res: Response) => {
  const { page = 1, limit = 10, status, search } = req.query;

  const tasks = await prisma.task.findMany({
    where: {
      userId: req.user!.userId,
      ...(status && { completed: status === "true" }),
      ...(search && {
        title: { contains: search as string, mode: "insensitive" },
      }),
    },
    skip: (Number(page) - 1) * Number(limit),
    take: Number(limit),
  });

  res.json(tasks);
};

export const getTask = async (req: AuthRequest, res: Response) => {
  const task = await prisma.task.findFirst({
    where: {
      id: Number(req.params.id),
      userId: req.user!.userId,
    },
  });

  if (!task) return res.status(404).json({ message: "Not found" });

  res.json(task);
};
export const updateTask = async (req: AuthRequest, res: Response) => {
  const task = await prisma.task.findFirst({
    where: {
      id: Number(req.params.id),
      userId: req.user!.userId,
    },
  });

  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  const updated = await prisma.task.update({
    where: { id: task.id },
    data: req.body,
  });

  res.json(updated);
};

export const deleteTask = async (req: AuthRequest, res: Response) => {
  const task = await prisma.task.findFirst({
    where: {
      id: Number(req.params.id),
      userId: req.user!.userId,
    },
  });

  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  await prisma.task.delete({
    where: { id: task.id },
  });

  res.json({ message: "Deleted" });
};
export const toggleTask = async (req: AuthRequest, res: Response) => {
  const task = await prisma.task.findFirst({
    where: {
      id: Number(req.params.id),
      userId: req.user!.userId,
    },
  });

  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  const updated = await prisma.task.update({
    where: { id: task.id },
    data: { completed: !task.completed },
  });

  res.json(updated);
};
import { Request, Response } from "express";
import { prisma } from "../utils/prisma";
import bcrypt from "bcrypt";
import {
  generateAccessToken,
  generateRefreshToken,
  verifyRefreshToken,
} from "../utils/jwt";

export const register = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  // ✅ 1. Check if user already exists (PUT HERE)
  const existingUser = await prisma.user.findUnique({
    where: { email },
  });

  if (existingUser) {
    return res.status(400).json({
      message: "User already exists",
    });
  }

  // ✅ 2. Hash password
  const hashed = await bcrypt.hash(password, 10);

  // ✅ 3. Create user
  const user = await prisma.user.create({
    data: { email, password: hashed },
    select: {
      id: true,
      email: true,
      createdAt: true,
    },
  });

  // ✅ 4. Return response
  res.status(201).json(user);
};

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  const user = await prisma.user.findUnique({ where: { email } });

  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const accessToken = generateAccessToken(user.id);
  const refreshToken = generateRefreshToken(user.id);

  await prisma.refreshToken.create({
    data: { token: refreshToken, userId: user.id },
  });

  res.json({ accessToken, refreshToken });
};

export const refresh = async (req: Request, res: Response) => {
  const { refreshToken } = req.body;

  const token = await prisma.refreshToken.findUnique({
    where: { token: refreshToken },
  });

  if (!token) return res.status(403).json({ message: "Invalid token" });

  const decoded: any = verifyRefreshToken(refreshToken);

  const accessToken = generateAccessToken(decoded.userId);

  res.json({ accessToken });
};

export const logout = async (req: Request, res: Response) => {
  const { refreshToken } = req.body;

  await prisma.refreshToken.delete({
    where: { token: refreshToken },
  });

  res.json({ message: "Logged out" });
};
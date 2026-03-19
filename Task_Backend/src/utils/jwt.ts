import jwt from "jsonwebtoken";

export const generateAccessToken = (userId: number) =>
  jwt.sign({ userId }, process.env.ACCESS_SECRET!, { expiresIn: "15m" });

export const generateRefreshToken = (userId: number) =>
  jwt.sign({ userId }, process.env.REFRESH_SECRET!, { expiresIn: "7d" });

export const verifyAccessToken = (token: string) =>
  jwt.verify(token, process.env.ACCESS_SECRET!);

export const verifyRefreshToken = (token: string) =>
  jwt.verify(token, process.env.REFRESH_SECRET!);
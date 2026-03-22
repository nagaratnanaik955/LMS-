import { prisma } from '../../config/db';
import { hashPassword, comparePassword } from '../../utils/password';
import { signAccessToken, signRefreshToken, verifyRefreshToken } from '../../utils/jwt';
import { RegisterInput, LoginInput } from './auth.validator';
import crypto from 'crypto';

export async function registerUser(input: RegisterInput) {
  const existing = await prisma.user.findUnique({ where: { email: input.email } });
  if (existing) throw Object.assign(new Error('Email already in use'), { status: 409 });

  const passwordHash = await hashPassword(input.password);
  const user = await prisma.user.create({
    data: { email: input.email, name: input.name, passwordHash },
  });

  const accessToken = signAccessToken({ userId: user.id, email: user.email });
  const refreshToken = signRefreshToken({ userId: user.id, email: user.email });
  await storeRefreshToken(user.id, refreshToken);

  return { user: { id: user.id, email: user.email, name: user.name }, accessToken, refreshToken };
}

export async function loginUser(input: LoginInput) {
  const user = await prisma.user.findUnique({ where: { email: input.email } });
  if (!user) throw Object.assign(new Error('Invalid credentials'), { status: 401 });

  const valid = await comparePassword(input.password, user.passwordHash);
  if (!valid) throw Object.assign(new Error('Invalid credentials'), { status: 401 });

  const accessToken = signAccessToken({ userId: user.id, email: user.email });
  const refreshToken = signRefreshToken({ userId: user.id, email: user.email });
  await storeRefreshToken(user.id, refreshToken);

  return { user: { id: user.id, email: user.email, name: user.name }, accessToken, refreshToken };
}

export async function refreshTokens(token: string) {
  let payload;
  try {
    payload = verifyRefreshToken(token);
  } catch {
    throw Object.assign(new Error('Invalid refresh token'), { status: 401 });
  }

  const tokenHash = hashStr(token);
  const stored = await prisma.refreshToken.findFirst({
    where: { userId: payload.userId, tokenHash, revoked: false },
  });
  if (!stored || stored.expiresAt < new Date()) {
    throw Object.assign(new Error('Refresh token expired or revoked'), { status: 401 });
  }

  // Rotate token
  await prisma.refreshToken.update({ where: { id: stored.id }, data: { revoked: true } });

  const newAccessToken = signAccessToken({ userId: payload.userId, email: payload.email });
  const newRefreshToken = signRefreshToken({ userId: payload.userId, email: payload.email });
  await storeRefreshToken(payload.userId, newRefreshToken);

  return { accessToken: newAccessToken, refreshToken: newRefreshToken };
}

export async function logoutUser(userId: number, token: string) {
  const tokenHash = hashStr(token);
  await prisma.refreshToken.updateMany({
    where: { userId, tokenHash },
    data: { revoked: true },
  });
}

async function storeRefreshToken(userId: number, token: string) {
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
  await prisma.refreshToken.create({
    data: { userId, tokenHash: hashStr(token), expiresAt },
  });
}

function hashStr(s: string): string {
  return crypto.createHash('sha256').update(s).digest('hex');
}

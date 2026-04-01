import 'dotenv/config';
import type { SignOptions } from 'jsonwebtoken';

function required(key: string): string {
  const value = process.env[key];
  if (!value) throw new Error(`Variável de ambiente obrigatória não definida: ${key}`);
  return value;
}

function resolvePort(defaultPort: number, specificEnvKeys: string[]): number {
  for (const key of specificEnvKeys) {
    const raw = process.env[key];
    if (!raw) continue;

    const parsed = Number(raw);
    if (Number.isInteger(parsed) && parsed > 0) return parsed;
  }

  return defaultPort;
}

export const config = {
  // Evita conflito quando o ambiente injeta PORT global para todos os processos PM2.
  port: resolvePort(4004, ['NIC_AUTH_PORT', 'AUTH_PORT']),
    jwt: {
    secret: required('JWT_SECRET'),
    expiresIn: (process.env.JWT_EXPIRES_IN || '8h') as SignOptions['expiresIn'],
  },
  db: {
    url: required('DATABASE_URL'),
  },
  cors: {
    origins: (process.env.CORS_ORIGINS || 'http://localhost:5173,http://localhost:4001')
      .split(',')
      .map((o) => o.trim()),
  },
};

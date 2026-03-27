import { PrismaClient } from "@/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";

declare global {
  // eslint-disable-next-line no-var
  var prisma: PrismaClient | undefined;
  // eslint-disable-next-line no-var
  var prismaPgPool: Pool | undefined;
}

const url = process.env.DATABASE_URL;

// Adapter-PG expects a standard Postgres URL (postgresql:// or postgres://).
// If DATABASE_URL is missing or uses prisma+postgres, queries will fail until you set a real Postgres URL.
const pool =
  globalThis.prismaPgPool ??
  new Pool({
    connectionString: url,
  });

const adapter = new PrismaPg(pool);

export const prisma = globalThis.prisma ?? new PrismaClient({ adapter });

if (process.env.NODE_ENV !== "production") {
  globalThis.prisma = prisma;
  globalThis.prismaPgPool = pool;
}


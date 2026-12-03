import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "./schema";

const globalForDb = globalThis as unknown as { pool?: Pool };

const pool =
  globalForDb.pool ??
  new Pool({
    connectionString: process.env.DATABASE_URL,
    max: process.env.NODE_ENV === "production" ? 5 : 10,
    ssl: process.env.DATABASE_SSL === "false" || /localhost|127\.0\.0\.1|\.railway\.internal/.test(process.env.DATABASE_URL ?? "")
      ? undefined
      : { rejectUnauthorized: false },
  });
if (process.env.NODE_ENV !== "production") globalForDb.pool = pool;

export const db = drizzle(pool, { schema });
export { schema };

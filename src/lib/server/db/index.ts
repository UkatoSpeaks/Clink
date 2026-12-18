import { DATABASE_URL } from '$app/env/private';
import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as schema from './schema.ts';

// Supabase's transaction pooler does not support prepared statements.
const client = postgres(DATABASE_URL, { prepare: false });

export const db = drizzle(client, { schema });

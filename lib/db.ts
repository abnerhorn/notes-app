import { Pool, QueryResultRow, QueryResult } from 'pg';

declare global{
    var pgPool: Pool | undefined;
}

export const pool = global.pgPool ?? new Pool(
    {connectionString: process.env.DATABASE_URL}
)

export function query<T extends QueryResultRow = QueryResultRow>(
    text: string,
    params?: any[]
): Promise<QueryResult<T>> {
    return pool.query<T>(text, params);
}
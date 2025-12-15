import { FastifyPluginAsync } from 'fastify';
import pool from '../db.js';

const plugin: FastifyPluginAsync = async (app) => {
  app.get('/', async (req) => {
    const limitParam = Number((req.query as { limit?: string })?.limit ?? 25);
    const limit = Number.isFinite(limitParam) && limitParam > 0 && limitParam <= 100 ? limitParam : 25;
    const result = await pool.query(
      `SELECT id, original_name, stored_name, stored_path, mime_type, size_bytes, uploaded_at
       FROM attachments
       ORDER BY uploaded_at DESC NULLS LAST
       LIMIT $1`,
      [limit]
    );
    return result.rows;
  });
};

export default plugin;

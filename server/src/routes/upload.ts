
import { FastifyPluginAsync } from 'fastify';
import { mkdir, stat } from 'node:fs/promises';
import { createWriteStream } from 'node:fs';
import { pipeline } from 'node:stream/promises';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import pool from '../db.js';

const sanitize = (name: string) => name.replace(/[^a-z0-9-_]/gi, '_');

const plugin: FastifyPluginAsync = async (app) => {
  const baseDir = (process.env.UPLOAD_DIR || path.join(process.cwd(), 'uploads')).trim();
  const uploadDir = path.isAbsolute(baseDir) ? baseDir : path.resolve(baseDir);
  await mkdir(uploadDir, { recursive: true });

  app.post('/', async (req, reply) => {
    const saved: Array<{ id: number; originalName: string | null; storedName: string | null; mimeType: string | null; sizeBytes: number; storedPath: string; uploadedAt: string }> = [];
    let fileCount = 0;

    const parts = req.parts();
    for await (const part of parts) {
      if (part.type !== 'file' || !part.filename) continue;

      fileCount += 1;
      const ext = path.extname(part.filename);
      const safeBase = sanitize(path.basename(part.filename, ext)) || 'bill';
      const storedName = `${safeBase}-${randomUUID()}${ext}`;
      const targetPath = path.join(uploadDir, storedName);

      await pipeline(part.file, createWriteStream(targetPath));
      const { size } = await stat(targetPath);

      const inserted = await pool.query(
        `INSERT INTO attachments (bill_id, blob_url, mime_type, size_bytes, original_name, stored_name, stored_path)
         VALUES ($1,$2,$3,$4,$5,$6,$7)
         RETURNING id, original_name, stored_name, stored_path, mime_type, size_bytes, uploaded_at`,
        [null, targetPath, part.mimetype ?? null, size, part.filename ?? null, storedName, targetPath]
      );

      const row = inserted.rows[0];
      saved.push({
        id: row.id,
        originalName: row.original_name,
        storedName: row.stored_name,
        mimeType: row.mime_type,
        sizeBytes: row.size_bytes,
        storedPath: row.stored_path,
        uploadedAt: row.uploaded_at
      });
    }

    if (fileCount === 0) {
      reply.status(400).send({ error: 'No files provided.' });
      return;
    }

    return reply.send({ message: 'Files stored locally.', files: saved });
  });
};

export default plugin;

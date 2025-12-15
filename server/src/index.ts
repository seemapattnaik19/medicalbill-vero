
import Fastify from 'fastify';
import cors from '@fastify/cors';
import multipart from '@fastify/multipart';
import billsRoutes from './routes/bills.js';
import uploadRoutes from './routes/upload.js';
import assistantRoutes from './routes/assistant.js';
import attachmentsRoutes from './routes/attachments.js';

const main = async () => {
  const app = Fastify({ logger: true });
  await app.register(cors, { origin: true });
  await app.register(multipart);

  app.register(billsRoutes, { prefix: '/api/bills' });
  app.register(uploadRoutes, { prefix: '/api/upload' });
  app.register(assistantRoutes, { prefix: '/api/assistant' });
  app.register(attachmentsRoutes, { prefix: '/api/attachments' });

  app.get('/api/summary', async () => {
    // TODO: query totals/upcoming from Postgres
    return { totalPendingCents: 0, upcomingCount: 0 };
  });

  app.get('/health', async () => ({ ok: true }));

  const port = Number(process.env.PORT || 3001);
  await app.listen({ port, host: '0.0.0.0' });
  console.log(`API running on port ${port}`);
};

main().catch((err) => {
  console.error('Failed to start Fastify server:', err);
  process.exit(1);
});

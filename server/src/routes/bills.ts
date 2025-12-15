
import { FastifyPluginAsync } from 'fastify';

const plugin: FastifyPluginAsync = async (app) => {
  app.get('/', async () => {
    return [
      { id: 1, providerName: 'City Medical Center', status: 'pending', description: 'Annual physical', amount_cents: 125000, due_date: new Date() }
    ];
  });
  app.post('/:id/schedule', async (req, reply) => reply.send({ ok: true }));
  app.post('/:id/pay', async (req, reply) => reply.send({ ok: true }));
};

export default plugin;

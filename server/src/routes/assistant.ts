
import { FastifyPluginAsync } from 'fastify';

const plugin: FastifyPluginAsync = async (app) => {
  app.post('/action', async (req, reply) => {
    const { action } = (req.body as any) || {};
    if (action === 'showOverdue') return reply.send({ items: [] });
    if (action === 'suggestPlan') return reply.send({ plan: [{ dueInDays: 30 }, { dueInDays: 60 }, { dueInDays: 90 }] });
    if (action === 'totalDue') return reply.send({ totalPendingCents: 0 });
    if (action === 'nextDue') return reply.send({ nextDueDate: null });
    return reply.send({ message: 'unknown action' });
  });
};

export default plugin;

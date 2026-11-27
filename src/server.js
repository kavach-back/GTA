import Fastify from 'fastify';
import helmet from '@fastify/helmet';
import view from '@fastify/view';
import ejs from 'ejs';
import { setupDashboardRoutes } from './modules/dashboard_routes.js';
import 'dotenv/config';

const fastify = Fastify({ logger: true });

fastify.register(helmet);
fastify.register(view, { engine: { ejs } });

// Register Routes
setupDashboardRoutes(fastify);

fastify.get('/health', async () => ({ status: 'ok' }));

const start = async () => {
  try {
    await fastify.listen({ port: process.env.PORT || 3000, host: '0.0.0.0' });
    console.log('GTA Platform Server Running!');
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};
start();

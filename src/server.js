import Fastify from 'fastify';
import helmet from '@fastify/helmet';
import view from '@fastify/view';
import ejs from 'ejs';
import path from 'path';
import { fileURLToPath } from 'url';
import { setupDashboardRoutes } from './modules/dashboard_routes.js';
import 'dotenv/config';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const fastify = Fastify({ logger: true });

fastify.register(helmet);
fastify.register(view, {
  engine: { ejs },
  root: path.join(__dirname, 'views')
});

setupDashboardRoutes(fastify);

fastify.get('/', async (req, reply) => reply.send("GTA Platform: System Operational. Please visit /panel to access the Command Centre."));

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

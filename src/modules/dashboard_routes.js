import { checkPanelAccess } from './auth_panel.js';

export function setupDashboardRoutes(fastify) {
  fastify.get('/panel', async (request, reply) => {
    // Basic Auth Check
    const { password } = request.query;
    if (!checkPanelAccess(password)) {
      return reply.status(401).send("Unauthorized");
    }
    return reply.view('dashboard.ejs', { emergencyFund: 500000 }); // Placeholder
  });
}

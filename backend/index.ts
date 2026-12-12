import {
  router,
  json,
  requireAuth,
  requireRole,
  roles,
  isRoleError,
} from '@appdeploy/sdk';

export const handler = router({
  'GET /api/_healthcheck': [async () => json({ message: 'Success' })],

  'POST /api/team/invite': [
    requireAuth(),
    requireRole('owner'),
    async ctx => {
      const body = ctx.body as { email?: string };
      const email =
        typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return json({ error: 'Enter a valid email address.' }, 400);
      }
      try {
        const invite = await roles.invite({
          email,
          role: 'admin',
          joinPath: '#/join',
        });
        return json({
          ok: true,
          emailed: invite.emailed,
          message: invite.emailed
            ? 'Co-Owner invitation sent.'
            : 'Invitation created, but email delivery is unavailable.',
        });
      } catch (error) {
        if (isRoleError(error)) {
          return json({ error: error.code }, 403);
        }
        throw error;
      }
    },
  ],

  'POST /api/team/join': [
    requireAuth(),
    async ctx => {
      const body = ctx.body as { code?: string };
      const code = typeof body.code === 'string' ? body.code.trim() : '';
      if (!code) return json({ error: 'Invitation code is required.' }, 400);
      try {
        const assignment = await roles.acceptInvite({ code });
        return json({ ok: true, role: assignment?.role ?? null });
      } catch (error) {
        if (isRoleError(error)) {
          return json({ error: error.code }, 400);
        }
        throw error;
      }
    },
  ],
});
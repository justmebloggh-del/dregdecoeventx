import path from 'path';
import type { IncomingMessage, ServerResponse } from 'http';
import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

// Runs the /api/*.ts serverless functions inside `npm run dev` so they work locally
// the same way they do on Vercel. Secrets come from .env.local and are never bundled.
const devApi = (): Plugin => ({
  name: 'dev-api',
  configureServer(server) {
    server.middlewares.use(async (req: IncomingMessage, res: ServerResponse, next) => {
      const url = req.url || '';
      if (!url.startsWith('/api/')) return next();
      const name = url.slice(5).split('?')[0];
      if (!/^[a-z-]+$/.test(name) || name.startsWith('_')) return next();
      try {
        const chunks: Buffer[] = [];
        for await (const c of req) chunks.push(c as Buffer);
        const raw = Buffer.concat(chunks).toString();
        const mod = await server.ssrLoadModule(`/api/${name}.ts`);
        const r: any = res;
        r.status = (c: number) => { res.statusCode = c; return r; };
        r.json = (b: unknown) => { res.setHeader('Content-Type', 'application/json'); res.end(JSON.stringify(b)); };
        (req as any).body = raw;
        await mod.default(req, r);
      } catch (e) {
        console.error(e);
        res.statusCode = 500;
        res.end(JSON.stringify({ error: 'Server error' }));
      }
    });
  },
});

export default defineConfig(({ mode }) => {
  // Expose .env.local values to the dev API functions only (process.env), not to client code.
  Object.assign(process.env, loadEnv(mode, '.', ''));
  return {
    server: { port: 3000, host: '0.0.0.0' },
    plugins: [react(), devApi()],
    resolve: { alias: { '@': path.resolve(__dirname, '.') } },
  };
});

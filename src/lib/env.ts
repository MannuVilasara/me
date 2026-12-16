import fs from 'node:fs';
import path from 'node:path';

let cachedEnvMtime = -1;
let cachedDotEnv: Record<string, string> = {};

function readLocalDotEnv(): Record<string, string> {
  try {
    const envPath = path.join(process.cwd(), '.env');
    if (!fs.existsSync(envPath)) return {};
    const stat = fs.statSync(envPath);
    if (stat.mtimeMs === cachedEnvMtime) return cachedDotEnv;

    const parsed: Record<string, string> = {};
    const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line || line.startsWith('#')) continue;
      const eq = line.indexOf('=');
      if (eq <= 0) continue;
      const k = line.slice(0, eq).trim();
      let v = line.slice(eq + 1).trim();
      if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) {
        v = v.slice(1, -1);
      } else {
        const commentIdx = v.indexOf(' #');
        if (commentIdx !== -1) v = v.slice(0, commentIdx).trim();
      }
      if (k) parsed[k] = v;
    }
    cachedEnvMtime = stat.mtimeMs;
    cachedDotEnv = parsed;
    return parsed;
  } catch {
    return {};
  }
}

/**
 * Reads runtime server environment variables across Vercel serverless runtime (process.env),
 * local Astro dev/preview (.env live on disk), and import.meta.env.
 */
export function getServerEnv(key: string): string | undefined {
  const fromProcess = typeof process !== 'undefined' ? process.env[key] : undefined;
  if (fromProcess && fromProcess.trim().length > 0) return fromProcess.trim();

  const localEnv = readLocalDotEnv()[key];
  if (localEnv && localEnv.trim().length > 0) return localEnv.trim();

  const metaEnv = import.meta.env as Record<string, string | undefined>;
  const fromMeta = metaEnv[key];
  return fromMeta && fromMeta.trim().length > 0 ? fromMeta.trim() : undefined;
}

export function jsonResponse(data: unknown, status = 200, maxAge = 0): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': maxAge > 0 ? `public, s-maxage=${maxAge}, stale-while-revalidate=${maxAge * 2}` : 'no-store',
    },
  });
}

import type { APIRoute } from 'astro';
import { jsonResponse } from '../../lib/env';
import { fetchDiscordPresence } from '../../lib/telemetry';

export const prerender = false;

export const GET: APIRoute = async () => {
  const data = await fetchDiscordPresence();
  if (!data) {
    return jsonResponse({ success: false, error: 'Failed to fetch Discord status' }, 502);
  }
  return jsonResponse(data, 200, 15);
};

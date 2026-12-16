import type { APIRoute } from 'astro';
import { jsonResponse } from '../../lib/env';
import { fetchLastfmNowPlaying } from '../../lib/telemetry';

export const prerender = false;

export const GET: APIRoute = async () => {
  const data = await fetchLastfmNowPlaying();
  return jsonResponse(data ?? { isPlaying: false }, 200, 0);
};

import type { APIRoute } from 'astro';
import { getServerEnv, jsonResponse } from '../../lib/env';

export const prerender = false;

export const GET: APIRoute = async () => {
  const apiKey = getServerEnv('WAKATIME_API_KEY');
  if (!apiKey) {
    return jsonResponse({ configured: false, data: null }, 200, 60);
  }

  try {
    const res = await fetch(
      `https://wakatime.com/api/v1/users/current/stats/last_7_days?api_key=${encodeURIComponent(apiKey)}`,
    );
    if (!res.ok) {
      return jsonResponse({ configured: true, error: 'Failed to fetch WakaTime stats.' }, res.status);
    }
    const payload = await res.json();
    return jsonResponse({ configured: true, ...payload }, 200, 300);
  } catch {
    return jsonResponse({ configured: true, error: 'Unexpected WakaTime error.' }, 500);
  }
};
